# BladderCare Connect — ASO & Store Assets Plan

Capacitor path (keep web codebase; do not rewrite in React Native). Bundle ID: `us.crfoundation.bladdercare`.

## Listing copy
- **Name:** BladderCare Connect
- **Subtitle (Apple, 30 chars):** Bladder diary & training
- **Short description (Play, 80 chars):** Private bladder diary, pelvic-floor training, urge SOS & caregiver tools.
- **Keywords:** bladder diary, incontinence tracker, pelvic floor exercises, Kegel timer, senior health, caregiver tool, urge control, timed voiding
- **Category:** Health & Fitness (Apple) / Health & Fitness (Play). Position as general wellness / self-care education, not a medical device.
- **Review notes:** "Self-care educational tool. Does not diagnose or treat. All data stored locally on device; no account, no tracking. Privacy: https://dirshco.github.io/bladdercare-connect/privacy.html Terms: https://dirshco.github.io/bladdercare-connect/terms.html"

## Screenshots (capture real UI, large text XL mode, demo data only — never real patient data)
Phone 1290×2796 (Apple) + 1080×1920 min (Play), tablet 2048×2732:
1. Home garden progress + Urge SOS — caption "Calm urge help in 60 seconds"
2. Diary 2-tap log + voice — "Log in 2 taps, or by voice"
3. Insights plain-language — "Patterns you can discuss with your clinician"
4. Learn colorful tiles + Read Aloud — "Plain-language lessons, read aloud"
5. Kegel timer levels — "Gentle pelvic-floor training"
6. Caregiver summary/PIN — "Caregiver view that protects dignity"
7. Privacy/onboarding disclaimer — "Private by design. No account."
Feature graphic 1024×500: navy/sage/coral, water-drop garden, name + "Bladder health help, with dignity."
Icon 1024×1024: regenerate PNG/adaptive from icon.svg at native build; no text, no medical cross claims.

## Native-only before submission
- Capacitor iOS/Android build on Mac/Android toolchain; @capacitor/local-notifications rolling queue (already scaffolded in native-bridge.js), Preferences migration, Haptics.
- HealthKit/Google Fit (optional water/mindfulness), biometric unlock for caregiver PIN, true background reminders, SQLite migration if diary volume demands it, E2EE cloud backup (opt-in), caregiver high-five sync (needs backend — privacy review first).
- Real-device QA: VoiceOver/TalkBack, 200% text, notifications permission flow, print/share PDF on Android WebView, beta with older adults/caregivers (TestFlight / Play internal).
- Clinical review sign-off (Learn, symptom check, meds tagger, size finder) and collaborator credentials confirmation.
