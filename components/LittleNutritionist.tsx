import Image from "next/image";

// Little Nutritionist is for teens and adults, so it sits apart from the
// primary school apps. Add `store` once it's released.
const store: string | undefined = undefined;

const POINTS = [
  "257 foods, with where each one grows and what's inside it",
  "38 organs and 21 food diagrams explained",
  "24 lectin-free recipes to cook and print",
  "300 nutrition science words, read aloud",
];

export default function LittleNutritionist() {
  return (
    <section id="little-nutritionist" className="border-t border-slate-200 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            For teens and adults
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            Little Nutritionist
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Real food and the body: what food is, where it grows, what&rsquo;s
            inside it and what each organ does with it. For iPhone and iPad.
            Free to start, with one optional purchase. No ads, no accounts and
            no data collected.
          </p>
        </div>
        <div className="mt-12 flex max-w-md flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <Image
            src="/images/apps/little-nutritionist.png"
            alt="Little Nutritionist app icon"
            width={256}
            height={256}
            className="h-16 w-16 rounded-2xl"
          />
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-400">
            {POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="pt-6">
            {store ? (
              <a
                href={store}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Get it on the App Store
              </a>
            ) : (
              <span className="inline-block rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-500 dark:border-white/15 dark:text-slate-400">
                Coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
