import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaCity,
  FaLandmark,
  FaGamepad,
  FaClock,
} from "react-icons/fa6";
import type { IconType } from "react-icons";

// Little Mayor is a city builder for adults (18+), so it has a page of its
// own rather than a card among the kids' apps. Add `store` once it's released.
const store: string | undefined = undefined;

export const metadata: Metadata = {
  title: "Little Mayor — Build cozy towns across Korea",
  description:
    "Grow a little town into a busy city, in real places across Korea. A cozy city builder for iPhone and iPad with real landmarks, over 30 little games, no ads and no account.",
  openGraph: {
    title: "Little Mayor — Build cozy towns across Korea",
    description:
      "Grow a little town into a busy city, in real places across Korea. For iPhone and iPad.",
    url: "https://stemsnapshots.com/little-mayor",
    siteName: "STEMSnapshots",
    type: "website",
    images: ["/images/little-mayor/banner.jpg"],
  },
};

const SECTIONS: {
  title: string;
  icon: IconType;
  points: string[];
}[] = [
  {
    title: "Grow your town",
    icon: FaCity,
    points: [
      "Homes, shops, workshops, farms, power and services, each with its own job",
      "Farms grow cabbage, rice, eggs, milk and more; workshops make kimchi, bread and egg tarts",
      "Fill orders, trade with the boats at your wharf, and welcome the visitors’ ferry",
      "A fire, a thief, someone hurt: send the fire engine, the police or an ambulance in time",
    ],
  },
  {
    title: "Real places in Korea",
    icon: FaLandmark,
    points: [
      "Seoul, Jeju, Busan, Incheon, Ganghwado, Jindo and Geoje, each a map of its own",
      "Build their palaces, temples, markets, beaches, bridges and mountains",
      "Every landmark has a short card about the real place and a quiz: collect its stamps in your passport",
    ],
  },
  {
    title: "A little game in every building",
    icon: FaGamepad,
    points: [
      "Over 30 little games: a café rush, kimchi matching, a rice harvest, catching a thief, packing orders and more",
      "A good round gives that building, or your whole town, a boost",
    ],
  },
  {
    title: "At your own pace",
    icon: FaClock,
    points: [
      "Buildings take real time, and the shops keep busy while you’re away",
      "The map follows the real seasons: cherry petals in spring, falling leaves in autumn",
      "Play in English, Korean or Traditional Chinese",
    ],
  },
];

const SCREENSHOTS: { src: string; alt: string; width: number; height: number }[] = [
  {
    src: "/images/little-mayor/iphone-town.jpg",
    alt: "A town on Sprout Island with a lake, shops, a workshop and a fire station, on iPhone",
    width: 644,
    height: 1400,
  },
  {
    src: "/images/little-mayor/ipad-island.jpg",
    alt: "A busy island town with hanok homes, wind turbines, a wharf and farms, on iPad",
    width: 1349,
    height: 1800,
  },
  {
    src: "/images/little-mayor/iphone-building.jpg",
    alt: "A town with a school, a police station and a farm being built, on iPhone",
    width: 644,
    height: 1400,
  },
];

const STATS = [
  { value: "7", label: "Real places in Korea" },
  { value: "30+", label: "Little games" },
  { value: "3", label: "Languages" },
  { value: "0", label: "Ads or accounts" },
];

function StoreButton() {
  return store ? (
    <a
      href={store}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-xl bg-linear-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-amber-300 hover:to-orange-400"
    >
      Get it on the App Store
    </a>
  ) : (
    <span className="inline-block rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-500 dark:border-white/15 dark:text-slate-400">
      Coming soon to the App Store
    </span>
  );
}

export default function LittleMayorPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-sky-100 to-white dark:from-sky-950/40 dark:to-surface-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-16 sm:py-24 lg:flex-row lg:justify-between">
          <div className="max-w-xl text-center lg:text-left">
            <div className="flex items-center justify-center gap-4 lg:justify-start">
              <Image
                src="/images/apps/little-mayor.png"
                alt="Little Mayor app icon"
                width={256}
                height={256}
                className="h-16 w-16 rounded-2xl shadow-lg"
              />
              <div className="text-left">
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  For iPhone and iPad
                </p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">
                  Little Mayor
                </p>
              </div>
            </div>
            <h1 className="mt-6 text-4xl font-bold text-slate-900 sm:text-5xl dark:text-white">
              Grow a little town into a busy city
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-400">
              Build cozy towns in real places across Korea. Start on Sprout
              Island with a City Hall and one road. Lay more roads, build
              homes, open a café, plant cabbage and rice, and watch people
              move in. Kkachi the magpie shows you each step, and when
              Sprout Island is finished, Jeju is yours as a gift.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <StoreButton />
              <a
                href="#features"
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white"
              >
                See what&rsquo;s inside
              </a>
            </div>
          </div>
          <div className="relative w-full max-w-xl shrink-0 lg:w-136">
            <div className="absolute -inset-8 -z-10 rounded-4xl bg-linear-to-br from-amber-300/30 to-sky-400/30 blur-3xl" />
            <Image
              src="/images/little-mayor/banner.jpg"
              alt="Little Mayor: a town square on a floating island, Kkachi the magpie, and the game on iPhone"
              width={2400}
              height={1028}
              sizes="(min-width: 1024px) 544px, 100vw"
              preload
              className="h-auto w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/2">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-end justify-center gap-4 sm:gap-8">
            {SCREENSHOTS.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes={i === 1 ? "(min-width: 640px) 380px, 40vw" : "(min-width: 640px) 220px, 25vw"}
                className={`h-auto rounded-3xl border-4 border-slate-900 shadow-xl dark:border-slate-700 ${
                  i === 1 ? "w-[40%] max-w-sm" : "w-[25%] max-w-54"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 border-t border-slate-200 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              What&rsquo;s inside
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              A cozy city builder, in real places
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Lay roads, plant farms, open workshops and grow a happy town,
              one building at a time.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/25 to-orange-500/25 text-amber-600 dark:text-amber-300">
                  <s.icon size={18} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                  {s.title}
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-400">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy and purchases */}
      <section className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/2">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                No ads
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Nothing gets between you and your town.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                No account
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Your cities are saved on your device and in your own iCloud.
                We collect no data.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Free to play
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Gems can be earned by playing, and bought in the app.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-white/3">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Get Little Mayor
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  Free on iPhone and iPad (iOS 16.4 or later). Rated 18+.
                  Read how the app handles your data in our{" "}
                  <Link
                    href="/privacy#little-mayor"
                    className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    privacy policy
                  </Link>
                  , or{" "}
                  <Link
                    href="/#feedback"
                    className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    send us feedback
                  </Link>
                  .
                </p>
              </div>
              <div className="shrink-0">
                <StoreButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
