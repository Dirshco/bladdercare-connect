#!/usr/bin/env python3
"""QA/a11y audit for BladderCare Connect static build. Exit 1 on issues."""
import re, sys
from pathlib import Path
root = Path(__file__).parent
issues = []
for name in ["index.html", "privacy.html", "terms.html", "manifest.json", "icon.svg", "config.js", "native-bridge.js"]:
    if not (root / name).exists():
        issues.append(f"MISSING {name}")
html = (root / "index.html").read_text(encoding="utf-8", errors="ignore")
if 'name="viewport"' not in html: issues.append("index: missing viewport")
if 'lang="en"' not in html: issues.append("index: missing lang")
ids = re.findall(r'id="([^"]+)"', html)
for i in sorted({x for x in ids if ids.count(x) > 1}):
    issues.append(f"duplicate id: {i}")
for img in re.findall(r"<img\b[^>]*>", html):
    if "alt=" not in img: issues.append(f"img missing alt: {img[:80]}")
for a in re.findall(r'<a\b[^>]*href="http[^"]*"[^>]*>', html):
    if "noopener" not in a: issues.append(f"external link missing noopener: {a[:100]}")
for btn in re.findall(r"<button\b[^>]*>(.*?)</button>", html, re.S):
    if not re.sub(r"<[^>]+>", "", btn).strip():
        issues.append("unlabeled button")
for token in ["gardenFill", "voiceBtn", "encBackupBtn", "obAgree", "caregiverCard", "symptomRead", "privacy.html", "terms.html"]:
    if token not in html: issues.append(f"missing feature token: {token}")
# contrast spot-checks (WCAG relative luminance)
def lum(hexc):
    c = [int(hexc[i:i+2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
for fg, bg, label in [("#17202b", "#faf7f1", "ink on warm"), ("#ffffff", "#1e3a5f", "white on navy"),
                      ("#ffffff", "#c2410c", "white on coral"), ("#425466", "#faf7f1", "muted on warm")]:
    r = ratio(fg, bg)
    print(f"contrast {label}: {r:.2f}:1")
    if r < 4.5: issues.append(f"contrast {label} {r:.2f} < 4.5")
print(f"{len(issues)} issue(s)")
for i in issues: print(" -", i)
sys.exit(1 if issues else 0)
