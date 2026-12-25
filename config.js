// ============================================================
// BladderCare Connect — CONFIG (single editable file)
// Coordinator: edit ONLY this file to update donation link,
// videos, collaborators, and external links. No build step.
// ============================================================

window.BC_CONFIG = {
  // CRF's live Zeffy donation form (same link used in the IMG Prep app).
  DONATION_URL: "https://www.zeffy.com/en-US/donation-form/donate-to-empower-new-researchers",

  ORG_NAME: "Combined Research Foundation (CRF)",
  PROGRAM_NAME: "Telegeriatric Research Fellowship (TGRF)",

  // External help links (verify before launch)
  LINKS: {
    medicareCareCompare: "https://www.medicare.gov/care-compare/?providerType=Physician",
    healthgradesSearch: "https://www.healthgrades.com/",
    nationalDiaperBank: "https://nationaldiaperbanknetwork.org/member-directory/",
    eldercareLocator: "https://eldercare.acl.gov/",
    googleMapsSearch: "https://www.google.com/maps/search/"
  },

  // Verified reputable videos (Dec 19, 2026).
  VIDEOS: [
    { title: "Stress Incontinence vs. Overactive Bladder: What You Need to Know", source: "Cleveland Clinic", url: "https://www.youtube.com/watch?v=daeqTBIWHKY", length: "2:38", topic: "Types" },
    { title: "The Truth about Urinary Incontinence", source: "Mayo Clinic Health System", url: "https://www.youtube.com/watch?v=d07SA-dAawE", length: "Video", topic: "Types" },
    { title: "Pelvic Floor Health and Aging: What's Common, What's Treatable", source: "Mayo Clinic", url: "https://www.youtube.com/watch?v=taDU2H-wPi0", length: "~31 min", topic: "Kegels" },
    { title: "Your pelvic floor", source: "NHS inform", url: "https://www.youtube.com/watch?v=K-12xUddhYQ", length: "Video", topic: "Kegels" },
    { title: "Pelvic Floor Exercises", source: "University Hospitals Dorset NHS", url: "https://www.youtube.com/watch?v=ywGlDFWLvNk", length: "~10 min", topic: "Kegels" },
    { title: "Taking Control of Overactive Bladder", source: "Urology Care Foundation", url: "https://www.youtube.com/watch?v=60dbsCtANHY", length: "Video", topic: "Daily" },
    { title: "7 tips to care for the caregiver", source: "Mayo Clinic Health System", url: "https://www.youtube.com/watch?v=UWD_ycnlUec", length: "Video", topic: "Caregiver" },
    { title: "5 maneras de aprovechar al máximo su visita al médico (en español)", source: "National Institute on Aging (NIA/NIH)", url: "https://www.youtube.com/watch?v=BincCVl-YsI", length: "Video", topic: "Caregiver" }
  ],

  // Add collaborators here as they are confirmed; only confirmed
  // names are shown on the live About page.
  COLLABORATORS: [
    { name: "Dr. Nadir Abdelrahman, MD, CMD", role: "Founder & Lead", affiliation: "Combined Research Foundation (CRF) / Telegeriatric Research Fellowship (TGRF)" },
    { name: "Dr. Malaz Salah", role: "Fellow Collaborator", affiliation: "Telegeriatric Research Fellowship (TGRF)" },
    { name: "Dr. Ryan Badawi", role: "Fellow Collaborator", affiliation: "Telegeriatric Research Fellowship (TGRF)" },
    { name: "Dr. Noon Yousif", role: "Fellow Collaborator", affiliation: "Telegeriatric Research Fellowship (TGRF)" },
    { name: "Dr. Ahmed D. Abdalrhim, M.D.", role: "Consultant, Nephrologist", affiliation: "Mayo Clinic", url: "https://www.mayoclinic.org/biographies/abdalrhim-ahmed-d-m-d/bio-20505095" }
  ]
};
