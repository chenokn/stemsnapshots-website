import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — STEMSnapshots",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: 30 December 2026
      </p>

      <div className="mt-10 space-y-8 text-slate-600 dark:text-slate-400">
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="mt-2">
            STEMSnapshots builds offline-first educational apps: Digital Lab
            for macOS, Windows and Linux, four apps for children on
            iPhone and iPad — Little Maths Dictionary, Little Scientist,
            Little Chemist and Little Zoologist — Little Nutritionist,
            for teens and adults, and Little Mayor, a city-building game for
            adults. Our apps run entirely on your device and do not
            collect personal information.
          </p>
        </section>

        <section id="kids-apps" className="scroll-mt-24">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Little Maths Dictionary, Little Scientist, Little Chemist and
            Little Zoologist
          </h2>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              We do not collect any information about you or your child.
            </span>{" "}
            These apps have no accounts, no sign-up, no ads, no analytics and
            no tracking, and they work offline. They don&rsquo;t ask for
            access to the camera, microphone, location, contacts or photos.
          </p>
          <p className="mt-2">
            So that your child can pick up where they left off, each app
            saves the following only on your device:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>the first name and avatar your child chooses</li>
            <li>the year group, phase or favourite animal group they pick</li>
            <li>
              lesson progress, quiz scores, coins, badges and
              certificates
            </li>
            <li>bookmarked or favourite words and animals, and recently viewed ones</li>
            <li>settings, such as read-aloud speed, music and appearance</li>
          </ul>
          <p className="mt-2">
            None of this is sent to us or to anyone else. Deleting the app
            deletes all of it, and you can clear it at any time from the
            app&rsquo;s Settings screen.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Read-aloud.
            </span>{" "}
            Words and lessons are read aloud by the speech voice built into
            your device, or by narration and animal calls recorded into the
            app. Nothing is
            recorded and nothing is sent over the internet.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Purchases.
            </span>{" "}
            Each app is free to start, with one optional purchase that
            unlocks everything. The purchase is handled entirely by Apple
            (App Store) or Google (Google Play); we never see your name,
            email address or payment details. A grown-up check appears
            before any purchase, and before any link that leaves the app.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Printing.
            </span>{" "}
            Printable pages, cards, worksheets and colouring pages are made on your device and
            go straight to your device&rsquo;s print or share options.
          </p>
        </section>

        <section id="little-nutritionist" className="scroll-mt-24">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Little Nutritionist
          </h2>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              We do not collect any information about you.
            </span>{" "}
            The app has no accounts, no sign-up, no ads, no analytics and no
            tracking, and it works offline. It doesn&rsquo;t ask for access
            to the camera, microphone, location, contacts or photos, and it
            doesn&rsquo;t connect to Apple Health.
          </p>
          <p className="mt-2">
            So that you can pick up where you left off, the app saves the
            following only on your device:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>the first name, avatar and background you choose</li>
            <li>foods explored, game scores, coins, badges and certificates</li>
            <li>favourite foods and recently viewed foods</li>
            <li>settings, such as read-aloud speed, music and appearance</li>
          </ul>
          <p className="mt-2">
            The app doesn&rsquo;t ask about your weight, health or what you
            eat. None of the above is sent to us or to anyone else. Deleting
            the app deletes all of it, and you can clear it at any time from
            the app&rsquo;s Settings screen.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Read-aloud and printing.
            </span>{" "}
            Text is read by the speech voice built into your device. Recipes,
            organ pages and certificates are made on your device and go
            straight to your device&rsquo;s print or share options.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Purchases.
            </span>{" "}
            The app is free to start, with one optional purchase that unlocks
            everything. The purchase is handled entirely by Apple or Google;
            we never see your name, email address or payment details.
          </p>
        </section>

        <section id="little-mayor" className="scroll-mt-24">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Little Mayor
          </h2>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              We do not collect any information about you.
            </span>{" "}
            The game has no accounts, no sign-up, no ads, no analytics and no
            tracking. It doesn&rsquo;t ask for access to the camera,
            microphone, location, contacts or photos.
          </p>
          <p className="mt-2">
            So that you can pick up where you left off, the game saves the
            following:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>your cities, with everything you have built and collected</li>
            <li>your Gems, landmark stamps and progress</li>
            <li>settings, such as language, music and sound</li>
          </ul>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              iCloud.
            </span>{" "}
            These are kept on your device and, if you use iCloud, in your own
            iCloud storage, so your cities can follow you to your other iPhone
            or iPad. That storage belongs to your Apple Account: we can&rsquo;t
            see it, and nothing is sent to us or to anyone else. Deleting the
            game removes what is on your device; what is in iCloud stays under
            your control in your device&rsquo;s iCloud settings.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Alerts.
            </span>{" "}
            &ldquo;Building ready&rdquo; alerts are off until you turn them on
            in the game&rsquo;s Settings, which asks for your permission
            first. They are scheduled on your device: we don&rsquo;t use push
            notifications, and no device token or other identifier is sent
            anywhere.
          </p>
          <p className="mt-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Purchases.
            </span>{" "}
            The game is free. Gems can be earned by playing, and bought in the
            app. Purchases are handled entirely by Apple; we never see your
            name, email address or payment details.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Digital Lab: information we collect from the app
          </h2>
          <p className="mt-2">
            Digital Lab does not require an account, an internet connection,
            or sign-in of any kind. It does not collect, transmit, or store
            personal information on any server. Everything the app remembers
            about your use of it — your discovered-elements progress, lesson
            completion, view preferences, and other settings — is saved in a
            local file on your own device and never leaves it. Uninstalling
            the app removes this data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Digital Lab: the books (PDF export)
          </h2>
          <p className="mt-2">
            Digital Lab can generate two printable books from inside the
            app — the Wonder Table (all 118 elements) and Compound Recipes
            (186 compounds) — each saved as a PDF on your device. Nothing is
            uploaded or transmitted to produce them, and we have no
            visibility into whether or how you use this feature.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            This website
          </h2>
          <p className="mt-2">
            This website uses Vercel Analytics to understand aggregate
            traffic (e.g. which pages are visited and roughly how many
            people visit). It does not use cookies, does not use tracking
            pixels, and does not build a profile of individual visitors.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Feedback
          </h2>
          <p className="mt-2">
            The feedback form on this site sends your message — and your
            email address, if you choose to provide one for a reply — directly
            to us via a transactional email provider (Resend). We don&rsquo;t
            store submissions in a database; the message simply arrives in our
            inbox like any other email. We use it only to read and respond to
            your feedback, and we don&rsquo;t add you to any mailing list.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Newsletter sign-up
          </h2>
          <p className="mt-2">
            If you enter your email in the &ldquo;notify me&rdquo; box on
            this site, we store that address with Resend (the same provider
            that delivers our feedback emails) so we can send you launch
            updates. This is a separate, explicit opt-in from the feedback
            form — submitting feedback does not sign you up for anything, and
            signing up for updates does not add you to any other list. Every
            email we send includes an unsubscribe link, and you can ask us to
            delete your address at any time through the{" "}
            <Link
              href="/#feedback"
              className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
            >
              feedback form
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Third-party services
          </h2>
          <p className="mt-2">
            We rely on a small number of service providers to run this
            website and app, and each only sees what it needs to do its job:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Vercel
              </span>{" "}
              — hosts this website and provides aggregate traffic analytics.
            </li>
            <li>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Resend
              </span>{" "}
              — delivers messages submitted through the feedback form to our
              inbox, and stores email addresses from the newsletter sign-up
              so we can send launch updates.
            </li>
            <li>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Apple and Google
              </span>{" "}
              — handle purchases in our iPhone, iPad and Android apps under
              their own privacy policies. We receive only confirmation that a
              purchase was made, never who made it or how they paid.
            </li>
          </ul>
          <p className="mt-2">
            Our apps contain no third-party advertising, analytics, social
            media or tracking code.
          </p>
          <p className="mt-2">
            We don&rsquo;t sell personal information, and we don&rsquo;t
            share it with anyone for advertising purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Children&rsquo;s privacy
          </h2>
          <p className="mt-2">
            Little Maths Dictionary, Little Scientist, Little Chemist and
            Little Zoologist are made for primary school children, Digital Lab for middle and
            high school classrooms, Little Nutritionist for teens and adults,
            and Little Mayor for adults. Because none of our apps collects
            personal information from anyone — regardless of age — there is
            nothing for us to gather, store, or share about a child using
            them. This is consistent with the Australian Privacy Principles
            (Privacy Act 1988), the US Children&rsquo;s Online Privacy
            Protection Act (COPPA) and the EU and UK GDPR.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Changes to this policy
          </h2>
          <p className="mt-2">
            If this policy changes, we&rsquo;ll update this page and revise
            the date above. We will never start collecting data from an app
            without first updating this policy and the app&rsquo;s privacy
            details in the App Store or Google Play. Since our apps
            don&rsquo;t phone home, the most current version always lives
            here on the website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Contact
          </h2>
          <p className="mt-2">
            Questions about this policy can be sent through the{" "}
            <Link
              href="/#feedback"
              className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
            >
              feedback form
            </Link>{" "}
            on our homepage. See also our{" "}
            <Link
              href="/terms"
              className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
