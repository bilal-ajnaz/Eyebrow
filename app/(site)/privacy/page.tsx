import type { Metadata } from "next";
import Link from "next/link";
import "./privacy.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Eyebrow stores on your Mac, the optional features that contact a third party, and what we never collect. No account, no analytics, no ads.",
};

const EFFECTIVE = "25 December 2026";

/** Every outbound request the app can make, and what triggers it. */
const outbound = [
  {
    service: "Open-Meteo",
    sent: "Your approximate coordinates, at roughly kilometre accuracy",
    when: "Every 30 minutes, once you have allowed Location for weather",
    off: "Deny Location access in System Settings",
  },
  {
    service: "Apple (geocoding)",
    sent: "The same coordinates, to turn them into a place name",
    when: "When your location changes, once you have allowed Location for weather",
    off: "Deny Location access in System Settings",
  },
  {
    service: "LRCLIB",
    sent: "The title and artist of the track playing",
    when: "On track change, while Lyrics is switched on",
    off: "Settings › Now Playing › Show lyrics",
  },
  {
    service: "ESPN",
    sent: "Nothing about you: a request for public scoreboard data",
    when: "While live scores are switched on (on by default)",
    off: "Settings › Tabs & Widgets › Track NFL, NBA & MLB scores",
  },
  {
    service: "CoinGecko",
    sent: "Nothing about you: a request for the current Bitcoin and Ethereum prices",
    when: "While crypto prices are switched on (off by default)",
    off: "Settings › Tabs & Widgets › Track BTC & ETH prices",
  },
  {
    service: "GitHub",
    sent: "The access token you gave Builds, to list your most recently pushed repositories and read the latest Actions run of each",
    when: "Every 2 minutes once you connect GitHub in Builds, and every 30 seconds while the Builds panel is open",
    off: "Builds › accounts › Disconnect, or remove the widget",
  },
  {
    service: "GitLab (gitlab.com or your own server)",
    sent: "The access token you gave Builds, to list your most active projects and read the latest pipeline of each",
    when: "Every 2 minutes once you connect GitLab in Builds, and every 30 seconds while the Builds panel is open",
    off: "Builds › accounts › Disconnect, or remove the widget",
  },
  {
    service: "Cloudflare (speed.cloudflare.com)",
    sent: "Nothing about you: test data downloaded and uploaded to measure your connection",
    when: "Only when you start a test in the Speed Test widget",
    off: "Don't start a test, or remove the widget",
  },
  {
    service: "Spotify's artwork host",
    sent: "Nothing about you: a request for the cover of the track playing",
    when: "On track change, while Spotify is your music source",
    off: "Settings › Now Playing: choose Apple Music",
  },
  {
    service: "LottieFiles",
    sent: "Nothing about you: a request for a default animation file",
    when: "Only if you turned the music bars off in an older version, which shows this animation in their place",
    off: "Applies only to that old setting; new installs never make this request",
  },
  {
    service: "Apple App Store (StoreKit)",
    sent: "Nothing about you from Eyebrow: macOS asks Apple whether this Apple Account owns Eyebrow Pro. Payment, if any, happens entirely with Apple",
    when: "At launch, and when you buy or restore Pro",
    off: "Cannot be switched off; it carries no personal data from the app",
  },
  {
    service: "Apple iCloud",
    sent: "The text, links and colours in your clipboard history (up to the latest 200), the notes and links on your Shelf, and your accent colour, volume HUD and clipboard retention settings, to your own iCloud account, not to us. Files, images and screenshots are not synced",
    when: "While iCloud sync is switched on (Pro, off by default)",
    off: "Settings › General › iCloud sync, or sign out of iCloud",
  },
];

const local = [
  ["Clipboard history", "Text, links, images, screenshots, colours and files you copied, kept for the retention period you chose (7, 30 or 365 days)."],
  ["Shelf items", "Files you dragged into the notch, held in the app's own storage until you remove them or drag them out."],
  ["Screenshots", "Captures intercepted before they reach your desktop, until you save, copy or dismiss them."],
  ["Calendar and Reminders", "Read from macOS to display your day. Never copied anywhere else."],
  ["Transcription", "Speech is transcribed by Apple's on-device recogniser. Audio never leaves your Mac and is not written to disk."],
  ["Browser tabs", "Read from the browsers you allow, shown in the notch, never stored or transmitted."],
  ["Face Unlock", "Off until you turn it on (Pro). Eyebrow keeps a set of numbers derived from each scan of your face, never a photo, and never records video. It also keeps the Mac password you give it, so it can type it at the lock screen. Both are encrypted with a key held in this Mac's Keychain, which only Touch ID or your Mac password can release. They are never synced to iCloud and never leave your Mac. Face recognition runs on your Mac."],
  ["Claude Code sessions", "Off until you turn it on (Pro). Eyebrow adds its hooks to Claude Code's settings in the folder you choose, then reads the session events Claude Code writes there to show them in the notch. The events stay on your Mac and are deleted after a few minutes. Turning the feature off removes the hooks."],
  ["Notes", "Notes you write in the Notes widget, with their formatting and any images you add, are saved as files in the app's own storage on your Mac. Eyebrow doesn't sync them or send them anywhere. If you ask Siri for a note, macOS passes that note's text to Siri to answer you (see Siri and Shortcuts)."],
  ["Siri and Shortcuts", "When you ask Siri to do something in Eyebrow, or run one of its Shortcuts actions, Eyebrow gives macOS only what that request needs: the time left on your timer, the names of your speakers, or the notes that match what you asked for. Apple handles Siri requests under its own privacy policy, and some may be processed on Apple's servers. Your notes are not added to Spotlight's index, and we never see any of it. Nothing is shared if you don't use Siri or Shortcuts with Eyebrow, except the names of your speakers, which macOS keeps on your Mac so Siri can recognise them."],
  ["Builds", "The GitHub and GitLab access tokens you give Builds are kept in this Mac's Keychain and sent only to the service they belong to. To find dev servers, Eyebrow checks the usual development ports on this Mac only (localhost); nothing about them leaves your Mac."],
  ["Colour picker", "The colour you're working on and your last 12 colours, kept in the app's settings. Picking from the screen uses macOS's own colour sampler, which reads only the pixel you click."],
  ["Settings", "Your preferences, stored in the app's own settings on your Mac."],
  ["Pro", "Whether you own Eyebrow Pro. The app checks this with the App Store through Apple's StoreKit; Eyebrow never sees your name, card or Apple Account details, and keeps no record of the purchase beyond the entitlement Apple returns."],
];

const permissions = [
  ["Calendar and Reminders", "To show your events and reminders."],
  ["Microphone and Speech Recognition", "For on-device transcription."],
  ["Accessibility", "To mute, turn the camera off and leave from the notch during a call, and, if you turn on Face Unlock, to type your password into the lock screen."],
  ["Camera", "For the mirror preview in the notch and, if you turn on Face Unlock, to recognise your face when your Mac is locked. Video is never recorded or sent anywhere."],
  ["Automation", "To control Music and Spotify, and to list and switch tabs in Safari, Chrome and Brave."],
  ["Screenshots folder", "The one folder you choose, so new screenshots can be picked up from it. Eyebrow does not record your screen."],
  ["Downloads folder", "To show the name and progress of files your browser is downloading. Eyebrow never reads or uploads what is in them."],
  ["Notifications", "To alert you when a focus timer ends, and when a build you follow in Builds fails."],
  ["Location", "To fetch weather for where you are."],
  ["Bluetooth", "To read the battery level of connected devices."],
];

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Privacy Policy</h1>
          <p>
            Written to be read, not to protect us. It says exactly what Eyebrow
            stores, what it sends, and when. Effective {EFFECTIVE}.
          </p>
        </div>
      </section>

      <section className="policy">
        <div className="wrap policy__body">
          <div className="policy__short">
            <div>
              <h2>The short version</h2>
              <p>
                Eyebrow has no account, no sign-in, no analytics, no
                advertising and no tracking. We do not run a server that
                receives your data, so there is nothing for us to collect,
                sell or hand over. We cannot see your clipboard, your files,
                your calendar or your screen.
              </p>
              <p>
                Six optional features contact a third party, because they
                cannot work otherwise: <strong>Weather</strong>,{" "}
                <strong>Lyrics</strong>, <strong>sports scores</strong> and{" "}
                <strong>crypto prices</strong>,{" "}
                <strong>Builds</strong>, which reads your CI runs from GitHub or
                GitLab with a token you give it, and <strong>Speed Test</strong>.
                Each is listed in full below, and each can be switched off.
              </p>
              <p>
                Eyebrow Pro changes none of that. The purchase is handled by
                Apple, and the optional <strong>iCloud sync</strong> it adds
                stores copied text, links and colours, your Shelf notes and
                links, and a few settings in your own iCloud account, where we
                cannot read them. It is off until you turn it on.
              </p>
              <p>
                <strong>Face Unlock</strong>, if you turn it on, keeps your
                face data and Mac password encrypted on your Mac only. They are
                never uploaded and never synced to iCloud.
              </p>
            </div>
          </div>

          <h2>What we collect about you</h2>
          <p>
            Nothing. Eyebrow does not create an account, assign you an
            identifier, or send us usage statistics, crash reports or
            diagnostics. There is no telemetry in the app.
          </p>

          <h2>What stays on your Mac</h2>
          <p>
            All of the following is read and stored locally, in the app&apos;s
            own storage on your machine. None of it is uploaded, and none of it
            is readable by us. The one exception is opt-in: with Pro, you can
            switch on iCloud sync, and the text, links and colours you copy,
            your Shelf notes and links, and a few settings are then also kept
            in your own iCloud account, where we cannot read them. Files,
            images and screenshots stay on your Mac.
          </p>
          <dl className="policy__list">
            {local.map(([term, body]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>

          <h2 id="third-parties">What leaves your Mac, and exactly when</h2>
          <p>
            These are every outbound request Eyebrow can make. Where a row says
            &ldquo;nothing about you&rdquo;, the request carries no personal
            data, though as with any web request the service receives your
            IP address. We receive none of it.
          </p>

          <div className="policy__wide">
            <table className="policy__table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">What is sent</th>
                  <th scope="col">When</th>
                  <th scope="col">How to stop it</th>
                </tr>
              </thead>
              <tbody>
                {outbound.map((row) => (
                  <tr key={row.service}>
                    <th scope="row">{row.service}</th>
                    <td data-label="What is sent">{row.sent}</td>
                    <td data-label="When">{row.when}</td>
                    <td data-label="How to stop it">{row.off}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Each of these services has its own privacy policy, and their
            handling of a request is theirs, not ours. Open-Meteo receives no
            identifier alongside the coordinates, and Eyebrow sends no API key
            or account with any of these requests, with one exception you opt
            into: Builds sends the access token you gave it to GitHub or
            GitLab, and to nowhere else.
          </p>

          <h2>Permissions, and why each is asked for</h2>
          <p>
            macOS asks before granting any of these, and Eyebrow only requests
            one when you switch on the feature that needs it. Every one is
            optional, and you can revoke any of them in System Settings ›
            Privacy &amp; Security at any time. Revoking a permission disables
            the feature that used it and nothing else.
          </p>
          <dl className="policy__list">
            {permissions.map(([term, body]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>

          <h2>Keeping and deleting your data</h2>
          <p>
            Clipboard history is kept for the period you choose in Settings
            (7, 30 or 365 days), and older items are removed automatically. You
            can clear the history at any time. Shelf items stay until you
            remove them, and screenshots are discarded once you dismiss them.
          </p>
          <p>
            Settings › Face Unlock › Delete Face Data and Password removes
            every scanned face and your saved password from the Keychain at
            once, and turns Face Unlock off.
          </p>
          <p>
            Because everything is local, deleting Eyebrow deletes your data
            with it. There is no copy of it anywhere else, and no request you
            need to send us to have it erased. If you switched on iCloud sync,
            the synced copy lives in your iCloud account, not with us. Items you
            delete in Eyebrow while sync is on are removed from iCloud too, so
            to empty it, delete your clips and Shelf items first, then turn
            sync off in Settings › General.
          </p>

          <h2>Children</h2>
          <p>
            Eyebrow is a general-purpose utility and is not directed at
            children under 13. It collects no personal information from anyone,
            children included.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If a future version of Eyebrow changes what it sends or stores,
            this page is updated before that version ships, and the effective
            date at the top changes with it. Material changes will also be
            noted in the app&apos;s release notes.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about any of this, including anything you think is
            inaccurate, go to{" "}
            <a className="textlink" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. A
            person reads it. You can also use the{" "}
            <Link className="textlink" href="/support">support page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
