import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-surface-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/app.svg"
            alt="Digital Lab app icon"
            width={1024}
            height={1024}
            className="h-7 w-7 shrink-0 rounded-[22%]"
          />
          <span className="hidden text-sm font-semibold tracking-wide text-slate-900 sm:inline dark:text-white">
            STEMSnapshots
          </span>
        </Link>
        {/* On the narrowest phones the links scroll sideways rather than run off the screen. */}
        <nav className="-my-2 ml-3 flex min-w-0 items-center gap-3.5 overflow-x-auto whitespace-nowrap py-2 text-sm text-slate-600 [scrollbar-width:none] sm:gap-6 dark:text-slate-400">
          <Link
            href="/#digital-lab"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Digital Lab
          </Link>
          <Link
            href="/#kids-apps"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Kids&rsquo; apps
          </Link>
          <Link
            href="/little-mayor"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Little Mayor
          </Link>
          {/* Feedback and Privacy are in the footer too, so phones and tablets show the rest on one line. */}
          <Link
            href="/#feedback"
            className="hidden transition-colors hover:text-slate-900 lg:inline dark:hover:text-white"
          >
            Feedback
          </Link>
          <Link
            href="/privacy"
            className="hidden transition-colors hover:text-slate-900 lg:inline dark:hover:text-white"
          >
            Privacy
          </Link>
          <Link
            href="/account"
            aria-label="My Account"
            className="flex items-center transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            {/* a person icon on phones, the words from sm up */}
            <FaUser size={14} className="sm:hidden" aria-hidden />
            <span className="hidden sm:inline">My Account</span>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
