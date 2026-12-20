# BladderCare Connect — Capacitor Native Wrapper Plan

The web/PWA build stays the single codebase. `native-bridge.js` is guarded:
on GitHub Pages `window.Capacitor` is undefined and everything no-ops.
`capacitor.config.json` is scaffolded (appId `us.crfoundation.bladdercare`,
webDir `.` — consider moving web assets to `www/` at wrap time).

## Setup (run by owner/developer on a build machine — not done yet)
```bash
npm init -y
npm install @capacitor/core @capacitor/cli
npm install @capacitor/local-notifications @capacitor/preferences @capacitor/haptics @capacitor/app @capacitor/share
npx cap init "BladderCare Connect" us.crfoundation.bladdercare --web-dir=.
npx cap add android
npx cap add ios   # requires macOS + Xcode
npx cap sync
```

## What the bridge already does when plugins exist
- **Local notifications**: rolling 3-day timed-voiding queue, capped at 60
  pending (iOS limit 64), refreshed on foreground (`appStateChange` +
  visibilitychange) and on reminder save. Permission requested only when the
  user saves reminders — never during onboarding. Android 13+
  POST_NOTIFICATIONS and Android 14+ SCHEDULE_EXACT_ALARM handled by plugin
  permission flow; verify exact-alarm declaration in Play Console.
- **Preferences migration shim**: copies `bc_*` localStorage keys to native
  Preferences on launch/foreground; localStorage remains source of truth
  until native build is tested. Nothing deleted.
- **Haptics**: Urge SOS start/midway/finish via @capacitor/haptics,
  `navigator.vibrate` fallback on web; Wake Lock keeps screen on during SOS.

## Still needed in native build
- Real app icons/splash from icon.svg (1024px PNG + adaptive icon).
- AndroidManifest / Info.plist permission strings in plain language.
- Report export: test Web Share + print in WebView; if print fails on
  Android, add client-side PDF (jsPDF) + @capacitor/share.
- Real-device test: notification delivery with screen locked, backup
  export/import via Files, large-text/XL layouts.
- Signing keys, store accounts, submission — owner only, after clinical review.
