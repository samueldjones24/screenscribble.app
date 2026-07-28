import type { Metadata } from "next";
import { Layout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Privacy | ScreenScribble",
  description: "Privacy policy for ScreenScribble.",
};

export default function PrivacyPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-3xl py-16 lg:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
          Privacy
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm font-medium text-zinc-600">
          Last updated: July 2026
        </p>

        <div className="mt-8 space-y-8 text-zinc-700">
          <p className="text-base leading-7">
            At ScreenScribble, we believe a desktop utility should respect your
            privacy. ScreenScribble is designed to work locally on your
            computer and collect as little information as possible.
          </p>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              What ScreenScribble Does
            </h2>
            <p className="mt-3 text-base leading-7">
              ScreenScribble allows you to draw temporary annotations over your
              screen during presentations, meetings, demonstrations and
              screenshots.
            </p>
            <p className="mt-3 text-base leading-7">
              Your drawings are rendered locally on your device and
              automatically disappear based on your configured timeout.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Data We Collect
            </h2>
            <p className="mt-3 text-base leading-7">
              ScreenScribble does not require you to create an account.
            </p>
            <p className="mt-2 text-base leading-7">
              ScreenScribble does not collect personal information.
            </p>
            <p className="mt-2 text-base leading-7">
              ScreenScribble does not collect your drawings.
            </p>
            <p className="mt-2 text-base leading-7">
              ScreenScribble does not record your screen.
            </p>
            <p className="mt-2 text-base leading-7">
              ScreenScribble does not upload screenshots or annotations to any
              server.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Local Settings
            </h2>
            <p className="mt-3 text-base leading-7">
              To remember your preferences, ScreenScribble stores configuration
              locally on your device. This may include settings such as:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-base leading-7">
              <li>Brush colour</li>
              <li>Brush size</li>
              <li>Drawing timeout</li>
              <li>Keyboard shortcuts</li>
              <li>Application preferences</li>
            </ul>
            <p className="mt-3 text-base leading-7">
              These settings remain on your computer and are not transmitted to
              us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Analytics
            </h2>
            <p className="mt-3 text-base leading-7">
              The current version of ScreenScribble does not include analytics
              or usage tracking.
            </p>
            <p className="mt-3 text-base leading-7">
              If analytics are introduced in a future version, this Privacy
              Policy will be updated before those features are enabled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Crash Reports
            </h2>
            <p className="mt-3 text-base leading-7">
              The current version of ScreenScribble does not automatically send
              crash reports or diagnostic information.
            </p>
            <p className="mt-3 text-base leading-7">
              If you choose to contact us for support, you may voluntarily
              provide logs or screenshots to help diagnose an issue.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Third-Party Services
            </h2>
            <p className="mt-3 text-base leading-7">
              The ScreenScribble website may use standard hosting
              infrastructure (such as Vercel) to deliver the website.
            </p>
            <p className="mt-3 text-base leading-7">
              The desktop application itself does not rely on third-party cloud
              services to perform its core functionality.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Software Updates
            </h2>
            <p className="mt-3 text-base leading-7">
              Future versions of ScreenScribble may check whether a newer
              version is available.
            </p>
            <p className="mt-3 text-base leading-7">
              Any update mechanism will only transmit the minimum information
              required to determine whether an update exists.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Children&apos;s Privacy
            </h2>
            <p className="mt-3 text-base leading-7">
              ScreenScribble is not directed toward children under the age of
              13.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Changes to This Policy
            </h2>
            <p className="mt-3 text-base leading-7">
              We may update this Privacy Policy from time to time as
              ScreenScribble evolves.
            </p>
            <p className="mt-3 text-base leading-7">
              When changes are made, the &quot;Last updated&quot; date at the top
              of this page will be revised.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              Contact
            </h2>
            <p className="mt-3 text-base leading-7">
              If you have any questions about this Privacy Policy, please
              contact us through the contact information provided on
              screenscribble.app.
            </p>
          </section>
        </div>
      </section>
    </Layout>
  );
}