import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { sendMagicLink } from "@/lib/magicLink";
import { getSessionEmail, clearSession } from "@/lib/session";
import { getLatestRelease } from "@/lib/githubRelease";
import DownloadButtons from "@/components/DownloadButtons";

async function handleSignIn(formData: FormData) {
  "use server";
  const email = formData.get("email");
  if (typeof email !== "string" || !email.trim()) {
    redirect("/account?error=invalid-email");
  }

  const result = await sendMagicLink(email);
  if (!result.ok) {
    redirect(`/account?error=send-failed&message=${encodeURIComponent(result.error)}`);
  }

  redirect("/account/check-email");
}

async function handleSignOut() {
  "use server";
  await clearSession();
  redirect("/account");
}

function errorMessage(error: string | undefined, message: string | undefined) {
  switch (error) {
    case "invalid-link":
      return "That link is invalid or has expired. Request a new one below.";
    case "invalid-email":
      return "Enter a valid email address.";
    case "send-failed":
      return message || "Couldn't send the sign-in email. Please try again.";
    default:
      return null;
  }
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const email = await getSessionEmail();
  const { error, message } = await searchParams;
  const errorText = errorMessage(error, message);

  if (!email) {
    return (
      <div className="mx-auto max-w-md px-6 py-24">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sign in
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Enter the email you used to buy Digital Lab — we'll send you a
          sign-in link.
        </p>
        {errorText && (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">
            {errorText}
          </p>
        )}
        <form action={handleSignIn} className="mt-6 flex flex-col gap-3">
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-white/15 dark:bg-white/[0.03] dark:text-white"
          />
          <button
            type="submit"
            className="rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-500"
          >
            Send sign-in link
          </button>
        </form>
      </div>
    );
  }

  const supabase = supabaseAdmin();
  const [{ data: customer }, release] = await Promise.all([
    supabase.from("customers").select("id").eq("email", email).maybeSingle(),
    getLatestRelease(),
  ]);

  const { data: licenses } = customer
    ? await supabase
        .from("licenses")
        .select("key, status, activated_devices, max_activations")
        .eq("customer_id", customer.id)
    : { data: null };

  return (
    <div className="mx-auto max-w-2xl px-6 py-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Account
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Signed in as {email}
          </p>
        </div>
        <form action={handleSignOut}>
          <button
            type="submit"
            className="text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Sign out
          </button>
        </form>
      </div>

      {!licenses || licenses.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No license found for this email yet. If you just purchased Digital
            Lab, the license can take a minute to appear — refresh this page
            shortly.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {licenses.map((license) => (
            <div
              key={license.key}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                License key
              </p>
              <p className="mt-2 font-mono text-lg text-slate-900 dark:text-white">
                {license.key}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
                {license.activated_devices} / {license.max_activations}{" "}
                devices activated
              </p>
            </div>
          ))}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Downloads
            </p>
            <div className="mt-4">
              <DownloadButtons release={release} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
