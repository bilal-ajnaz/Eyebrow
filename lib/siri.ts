/**
 * Set to true once Eyebrow 5.2 is live on the App Store. It takes the
 * "Coming soon" label off Ask Siri everywhere and drops the "From version
 * 5.2" wording.
 */
export const siriLive = false;

/** The ten phrases in EyebrowShortcuts (Siri/EyebrowIntents.swift), one of each. */
export const siriPhrases = [
  { say: "Start a timer in Eyebrow", does: "Counts down in the notch, for the length set in the Timer widget" },
  { say: "Pause my Eyebrow timer", does: "Or resume it, or stop it" },
  { say: "How long is left on my Eyebrow timer", does: "Siri tells you the time left" },
  { say: "Keep my Mac awake for 1 hour with Eyebrow", does: "Or 30 minutes, 2 hours or 4 hours" },
  { say: "Let my Mac sleep with Eyebrow", does: "Turns Stay Awake off" },
  { say: "Make a note in Eyebrow", does: "Siri asks what it should say, then saves it" },
  { say: "Run a speed test with Eyebrow", does: "Download, upload and ping, in about 15 seconds" },
  { say: "Switch speaker with Eyebrow", does: "Siri asks which speaker or headphones to use" },
  { say: "Mute my microphone with Eyebrow", does: "In every app. Say unmute to turn it back on" },
  { say: "Open Clipboard in Eyebrow", does: "Or Home, Shelf, Audio, Weather or Widgets" },
];
