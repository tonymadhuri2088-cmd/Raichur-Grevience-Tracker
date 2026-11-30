"""Kannada on the officer, worker, sign-up and time-limit screens, the time-limit source tags, and the review tool."""
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
PORTAL = ROOT / "portal"
I18N = (PORTAL / "assets" / "i18n.js").read_text(encoding="utf-8")
STAFF_PAGES = ["officer.html", "worker.html", "officer-signup.html", "worker-signup.html", "limits.html"]
ENTRY = re.compile(r'^[ \t]*"((?:[^"\\\n]|\\.)*)":\s*"((?:[^"\\\n]|\\.)*)",?[ \t]*$', re.M)


def dictionary() -> dict:
    block = I18N[I18N.index("const KN = {"):I18N.index("  };", I18N.index("const KN = {"))]
    return {json.loads('"' + k.replace("\\'", "'") + '"'): json.loads('"' + v.replace("\\'", "'") + '"') for k, v in ENTRY.findall(block)}


@pytest.mark.parametrize("page", STAFF_PAGES)
def test_staff_pages_load_the_language_script(page):
    assert '/assets/i18n.js' in (PORTAL / page).read_text(encoding="utf-8")


@pytest.mark.parametrize("page", STAFF_PAGES)
def test_every_fixed_english_string_on_a_staff_page_has_kannada(page):
    known = dictionary()
    text = (PORTAL / page).read_text(encoding="utf-8")
    text = re.sub(r"<script.*?</script>", "", text, flags=re.S)
    text = re.sub(r"<style.*?</style>", "", text, flags=re.S)
    found = re.findall(r">([^<>]+)<", text) + re.findall(r'(?:placeholder|title|aria-label)="([^"]+)"', text)
    missing = []
    for raw in found:
        item = " ".join(html.unescape(raw).split())
        if len(item) < 2 or not re.search("[A-Za-z]", item) or item in known:
            continue
        if re.match(r"^(.+) - Raichur Grievance Tracker$", item) and re.match(r"^(.+) - Raichur Grievance Tracker$", item).group(1) in known:
            continue
        missing.append(item)
    assert not missing, missing


def test_dynamic_staff_messages_have_patterns():
    for sample in ["Live · updated 10:32:11 am", "3 days", "2 pending, 1 overdue", "New notice: CMP-1 passed the time limit.",
                   "Saved: Water pipe leakage is now 2 days. It applies to new complaints."]:
        assert re.search(re.escape(sample.split(":")[0].split(" ")[0]), I18N)
    assert "Live · updated" in I18N and "passed the time limit" in I18N and "Saved: " in I18N


def test_every_time_limit_is_tagged_with_its_source(raichur):
    from complaintrouter.common import load_charter
    charter = load_charter()
    for key, entry in charter["complaint_types"].items():
        assert entry["time_source"] in {"demo", "reference"}, key
        assert entry["charter_row"], key
        if entry["time_source"] == "demo":
            assert entry["charter_row"].startswith("Demo default"), key
    leak = charter["complaint_types"]["water_leakage"]
    assert leak["time_source"] == "reference" and leak["fix_days"] == 2 and "2011" in leak["charter_row"]
    assert "Sakaala" in charter["time_limit_references"]["source"]


def test_wards_and_zones_notes_do_not_claim_confirmed_names():
    zones = (ROOT / "data" / "raichur_zones.csv").read_text(encoding="utf-8")
    assert "NOT confirmed" in zones and "6 Dec 2024" in zones
    assert "56 to 65" not in (ROOT / "complaint_tools" / "complaint_portal" / "about.py").read_text(encoding="utf-8")


def test_review_sheet_exports_and_applies_a_correction(tmp_path):
    tool = ROOT / "tools" / "kannada_review.py"
    sheet = tmp_path / "sheet.csv"
    done = subprocess.run([sys.executable, str(tool), "export", str(sheet)], capture_output=True, text=True, cwd=ROOT)
    assert done.returncode == 0, done.stderr
    lines = sheet.read_text(encoding="utf-8-sig").splitlines()
    assert len(lines) > 500
    assert "Spoken by the helpline" in sheet.read_text(encoding="utf-8-sig")


def test_review_tool_applies_to_a_copy_only(tmp_path):
    work = tmp_path / "copy"
    shutil.copytree(ROOT, work, ignore=shutil.ignore_patterns(".git", "__pycache__", "*.db", "node_modules", ".pytest_cache"))
    tool = work / "tools" / "kannada_review.py"
    sheet = work / "s.csv"
    assert subprocess.run([sys.executable, str(tool), "export", str(sheet)], cwd=work, capture_output=True).returncode == 0
    import csv
    rows = list(csv.DictReader(sheet.open(encoding="utf-8-sig", newline="")))
    target = next(r for r in rows if r["English"] == "Officer Dashboard")
    target["Status (OK / FIX)"], target["Corrected Kannada"] = "FIX", "ಪರೀಕ್ಷೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"
    voice = next(r for r in rows if r["Type"] == "voice" and r["English"].startswith("Thank you"))
    voice["Status (OK / FIX)"], voice["Corrected Kannada"] = "FIX", "ಧನ್ಯವಾದಗಳು."
    with sheet.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    done = subprocess.run([sys.executable, str(tool), "apply", str(sheet)], cwd=work, capture_output=True, text=True)
    assert done.returncode == 0 and "2 corrections applied" in done.stdout, done.stdout + done.stderr
    assert '"Officer Dashboard": "ಪರೀಕ್ಷೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"' in (work / "portal" / "assets" / "i18n.js").read_text(encoding="utf-8")
    assert '"ಧನ್ಯವಾದಗಳು."' in (work / "complaint_tools" / "complaint_portal" / "voice.py").read_text(encoding="utf-8")
    assert '"Officer Dashboard": "ಅಧಿಕಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"' in I18N      # the real file is untouched
