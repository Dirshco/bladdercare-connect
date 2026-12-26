# BladderCare Connect

Static, mobile-first web app for bladder-health education for older adults and caregivers.
Plain language (about grade 6–8), navy/teal warm design, WCAG-minded contrast,
48px+ touch targets, text-size toggle (Normal / Large / XL, saved on device).

**Educational only — not medical advice.** A disclaimer banner and footer say so on every view.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: Home, Diary, Find Care, Learn, About (bottom 5-tab nav). Styles and script are inline. |
| `config.js` | **Single editable file** for the coordinator: donation URL, videos, collaborators, external links. |
| `README.md` | This file. |

No build step. No dependencies. Works as plain static files.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
cd bladdercare-connect
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)

Coordinator handles deployment — do not push from here without approval.

1. Put `index.html`, `config.js`, and `README.md` in the repo (root or `/docs`).
2. GitHub repo → **Settings → Pages** → deploy from the branch/folder containing `index.html`.
3. Visit the Pages URL and test on a phone: tabs, diary save, ZIP search, print view.

## Before launch — coordinator checklist

Edit **only `config.js`**:

- [x] `DONATION_URL` — set to CRF's live Zeffy donation form (Dec 19, 2026).
- [ ] `VIDEOS` — replace every `[PLACEHOLDER]` entry with a **verified** video
      (real title, source, URL, length) and set `placeholder: false` (or remove the flag).
- [ ] `COLLABORATORS` — replace placeholder names/roles with the real CRF + TGRF roster.
- [ ] `LINKS` — verify Medicare Care Compare, Healthgrades, National Diaper Bank,
      and Eldercare Locator URLs still resolve.
- [ ] Clinical review of all Learn cards and red-flag wording.
- [ ] Test print export (Diary → Print 3-day diary) and Copy text on iOS/Android.

## Features

- **Home** — greeting, quick cards (Log event, Find care, Learn videos, Caregiver guide),
  collapsible red-flag banner (can't urinate, blood, fever/chills, sudden confusion, back pain).
- **Diary** — 2-tap log (pick event → Save), date/time, fluid type/oz, leak amount
  (None/Small/Moderate/Large), urgency 1–3, trigger (cough/sneeze/couldn't reach/unknown);
  list + delete, summary with CSS-bar charts (day vs. night, triggers, counts),
  printable 3-day export (`window.print` print view + copy-text), Load Demo Data, Clear data.
- **Find Care** — 5-digit ZIP validation; Providers vs. Supplies toggle.
  Providers: Urologist, Urogynecologist, Geriatrician, Pelvic Floor PT with Google Maps
  search links using the ZIP, plus Medicare Care Compare and Healthgrades links.
  Supplies: Maps links for medical supply/pharmacy, National Diaper Bank, Eldercare Locator,
  and a pads vs. pull-ups vs. briefs comparison (absorbency, skin barriers).
- **Learn** — filter chips (All/Types/Daily/Kegels/Skin/Caregiver/Videos); cards for
  stress/urge/overflow/functional/mixed types; timed voiding, bladder training,
  diet/caffeine, hydration (don't restrict fluids); Kegel step guide + guided
  squeeze-hold-relax timer (start/stop/reset, rep count); skin/dermatitis/odor/home safety;
  caregiver communication and fall risk. Video cards render from `config.js` `VIDEOS`.
- **About** — CRF donation card (`DONATION_URL`, opens new tab), CRF + TGRF collaborator
  roster grid from `config.js`, disclaimer, and privacy note.

## Privacy

Diary entries and text-size preference are stored **only in the browser's localStorage
on the user's device**. No data leaves the device; there is no backend, account, or analytics.
"Clear all data" in the Diary deletes entries. External links (Maps, Medicare, etc.)
open third-party sites with their own privacy policies.

## Accessibility

Semantic landmarks, skip link, labeled controls, `aria-pressed` toggles/chips,
`aria-live` status messages, visible focus outlines, 48px+ targets,
bottom tab bar with `aria-current`, and a persisted Normal/Large/XL text toggle.

## v1.1.0 app release (Dec 26, 2026, Qwen recommendations — mirroring the COPD DeepSeek pass)
Clinical governance card in About (owner CRF/TGRF, app v1.1.0, clinical content v1.1 dated Dec 26, 2026, clinical review honestly **pending**, 6-month review cycle, next review Jun 2027) with Clinical References (AUA/SUFU OAB guideline, NICE NG123, International Continence Society). Red-flag STOP banner appears immediately when any red-flag symptom is ticked (icon + bold text, not color alone). "Check my meds" gained a hard not-exhaustive / never-stop-start-or-change-dose disclaimer and two new local groups (sedative sleep/anxiety medicines; memory medicines/cholinesterase inhibitors). Backup section now warns plainly that localStorage data can be lost (cache clear, phone change, private browsing) and that plain JSON backups are unencrypted. The printable 3-day diary now leads with a clinician summary (day/night voids and leaks + per-day totals). Local profile switcher: per-person profiles on one device with snapshot-isolated data, a persistent "Logging for: [name]" bar, and lossless migration of existing data into the default profile. High-contrast toggle in the header (persisted; text sizes already existed). 6-week training plan is now checkable weekly modules with a gentle progress line. Voice diary gained a "Type instead" fallback and a microphone-permission note. Find Care privacy wording corrected (app collects/saves nothing; the external site the user taps receives the ZIP they typed). Physician feedback privacy note clarifies it opens the user's own email app and nothing is sent until they send it. Still NOT built, by design: cloud sync/accounts, dose changes, AI diagnosis chat, clinician messaging, wearables, any FDA/validation/outcome claims. Clinical review remains pending.

## v2.1 hardening (Dec 20, 2026)
Audit pass (viewport/alt/aria/rel clean), PWA `manifest.json` + `icon.svg`, JSON backup export/import, Urge SOS `aria-live` + Wake Lock + vibration/haptics, offline video fallback summaries, local "Check my meds" educational tagger (prescriber-discussion banner, never stop meds), patient-initials report header, guarded Capacitor bridge (`native-bridge.js`: rolling 3-day local-notification queue under iOS 64 cap, Preferences migration shim — no-op on web), `capacitor.config.json`/`package.json` scaffold, `CAPACITOR.md`, `STORE-COMPLIANCE.md`. Native build, clinical review, and store submission still pending — see STORE-COMPLIANCE.md blockers.

## v2 (Dec 20, 2026)
Onboarding (skippable/replayable), store-grade privacy.html + terms.html, colorful Learn tiles/search/progress/quiz, Urge SOS, timed-voiding reminders + notifications, 6-week bladder training, pelvic-floor levels/streaks, caffeine/evening-fluid insights, 7-day doctor report + share, product size finder, travel/nighttime checklists, symptom check, caregiver mode, goals/streaks/badges. All localStorage-only; educational, not medical advice; clinical review still needed.


## v4 professional polish (Dec 20, 2026, Qwen recommendations, Capacitor path)
Senior design system (warm off-white/navy/sage/coral/calm blue, 48px+ targets, fill/pop micro-interactions, reduced-motion respect), garden/water-drop progress with dignified badges (Seedling→Strong Oak) and forgiving streak freeze, plain-language smart insights (caffeine after 2 PM, evening fluids), guarded voice-to-text diary, Read Aloud TTS (Learn + symptom check), caregiver PIN lock summary view, onboarding "I Understand" disclaimer checkbox, Urge SOS slowing vibration pattern, WebCrypto passphrase-encrypted backup/restore (AES-GCM/PBKDF2), polished print stylesheet for clinician PDF reports, `ASO-STORE-ASSETS.md`, and `audit.py` QA/a11y/contrast checks. Native-only: background notifications, HealthKit/Google Fit, biometrics, SQLite/E2EE cloud, caregiver sync — see ASO doc.

## v5 accordion menu (Dec 20, 2026)
New Menu tab with a colorful accordion: Profile (name/initials, caregiver, 4-digit passcode, language preference, font-size and light/dark/system radio preferences), Medications (saved on-device list with plain-word explanations e.g. Lasix = water pill, add/edit/delete, copy/share and printable doctor-visit list), Exercises (guided Kegel timer moved here), Privacy, Disclaimer, Our Team (colorful cards), and Contact Us. Introduction re-shown once (v5 flag) with prominent replay buttons; "I am using this app as" is now a large radio-card list on Home, Profile, and in the introduction. Cards across the app use rotating color tints. All data remains localStorage-only; medication explanations are educational and need clinical review.
