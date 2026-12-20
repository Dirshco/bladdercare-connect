# BladderCare Connect — Store Compliance Checklist

Status: **not submitted**. Clinical review required before any store submission.
Privacy: https://dirshco.github.io/bladdercare-connect/privacy.html
Terms/disclaimer: https://dirshco.github.io/bladdercare-connect/terms.html
Support: info@crfoundation.us

## Positioning (both stores)
- [ ] Describe as educational self-tracking tool, **not** a diagnostic/medical device.
- [ ] No claims to diagnose, treat, cure, or prevent incontinence or any condition.
- [ ] Symptom check + "Check my meds" labeled educational, prescriber-discussion only,
      never advise stopping/changing medicines (implemented in app).
- [ ] About page lists collaborator name/role/affiliation + support email.
      TODO before submission: full credentials for Dr. Malaz Hasan (confirm with her)
      and named clinical reviewer once review is complete.

## Apple App Store
- [ ] Guideline 1.4.1 (physical harm / medical accuracy): disclaimer in onboarding,
      About, terms.html; urgent-care wording; clinician-review sign-off recorded.
- [ ] Guideline 5.1.3 (health data): no data leaves device; no HealthKit use;
      privacy label = "Data Not Collected".
- [ ] Privacy policy URL + support URL in App Store Connect.
- [ ] Age rating questionnaire answered for medical/health content.
- [ ] Screenshots from real native build (not web mockups), 48px+ targets,
      large-text mode shown.
- [ ] TestFlight internal test: local notifications (64-cap rolling queue),
      share/print report, backup restore.

## Google Play
- [ ] Health Apps declaration: health education / self-tracking category,
      not a medical device.
- [ ] Data Safety form: **No data collected, No data shared** (localStorage /
      native Preferences only; ZIP used locally to build links; no analytics/ads).
- [ ] Account/data deletion: no account exists; in-app "Delete all my app data"
      + backup export documented in privacy.html.
- [ ] Target API level current; POST_NOTIFICATIONS (Android 13+) and
      SCHEDULE_EXACT_ALARM (Android 14+) requested only after first reminder saved.
- [ ] Internal testing track AAB first; verify notification delivery on real device.

## Native wrapper (Capacitor)
See CAPACITOR.md. Bundle ID proposed: `us.crfoundation.bladdercare`
(confirm against CRF store enrollment; D-U-N-S pending as of Dec 19, 2026).

## Pre-submission blockers
1. Clinical review (medication-trigger text, urge suppression, size-finder thresholds).
2. Collaborator credentials confirmed.
3. Native build + real-device notification/PDF-share testing.
4. Store accounts under CRF (Apple nonprofit waiver / Google Play org) — owner submits.
