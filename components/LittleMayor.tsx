import Image from "next/image";
import Link from "next/link";

// Little Mayor is a city builder for adults (18+), so it sits apart from the
// kids' apps; its full page is /little-mayor.
export default function LittleMayor() {
  return (
    <section id="little-mayor" className="border-t border-slate-200 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              A game for adults
            </p>
            <div className="mt-3 flex items-center gap-4">
              <Image
                src="/images/apps/little-mayor.png"
                alt="Little Mayor app icon"
                width={256}
                height={256}
                className="h-14 w-14 rounded-2xl"
              />
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Little Mayor
              </h2>
            </div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Grow a little town into a busy city, in real places across
              Korea: Seoul, Jeju, Busan and more. Build real landmarks, play
              over 30 little games and grow your town at your own pace. For
              iPhone and iPad. Free, with no ads and no account.
            </p>
            <Link
              href="/little-mayor"
              className="mt-6 inline-block rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-500"
            >
              Meet Little Mayor
            </Link>
          </div>
          <Link href="/little-mayor" className="block w-full max-w-xl shrink-0 lg:w-128">
            <Image
              src="/images/little-mayor/banner.jpg"
              alt="Little Mayor: a town square on a floating island and the game on iPhone"
              width={2400}
              height={1028}
              sizes="(min-width: 1024px) 512px, 100vw"
              className="h-auto w-full rounded-2xl shadow-xl transition-transform hover:scale-[1.02]"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
