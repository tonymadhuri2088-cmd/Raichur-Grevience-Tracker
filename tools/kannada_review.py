#!/usr/bin/env python3
"""Kannada review sheet for the Raichur Grievance Tracker.

  python3 tools/kannada_review.py export [out.xlsx]   -> a sheet a native Kannada speaker can check
  python3 tools/kannada_review.py apply  sheet.xlsx   -> writes the corrections back into the code

The sheet lists every Kannada line the app shows or speaks: screen text (portal/assets/i18n.js), the
office and complaint-type names (data/charter_raichur.json), and the helpline and AI agent voice lines
(complaint_tools/complaint_portal/voice.py and voice_agent.py). The reviewer fills "Corrected Kannada" only where a line is wrong
or unnatural, and sets "Status" to OK or FIX. `apply` changes only the rows that have a correction.

All Kannada in the project so far is a first draft that has NOT been checked by a native speaker.
"""
from __future__ import annotations

import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N = ROOT / "portal" / "assets" / "i18n.js"
CHARTER = ROOT / "data" / "charter_raichur.json"
VOICE = ROOT / "complaint_tools" / "complaint_portal" / "voice.py"
AGENT = ROOT / "complaint_tools" / "complaint_portal" / "voice_agent.py"

HEAD = ["ID", "Where it is used", "Type", "English", "Kannada (draft)", "Status (OK / FIX)", "Corrected Kannada", "Comment"]
HAS_KANNADA = re.compile(r"[ಀ-೿]")
ENTRY = re.compile(r'^[ \t]*"((?:[^"\\\n]|\\.)*)":\s*"((?:[^"\\\n]|\\.)*)",?[ \t]*$', re.M)


def js_text(raw: str) -> str:
    """The text a JavaScript double-quoted literal stands for."""
    return json.loads('"' + raw.replace("\\'", "'") + '"')


def js_literal(text: str) -> str:
    """Text as it is written between JavaScript double quotes (non-ASCII kept as is)."""
    return json.dumps(text, ensure_ascii=False)[1:-1]


def screen_rows() -> list[dict]:
    source = I18N.read_text(encoding="utf-8")
    start = source.index("const KN = {")
    end = source.index("  };", start)
    block = source[start:end]
    rows, group = [], "Screen text"
    comments = [(m.start(), m.group(1).strip()) for m in re.finditer(r"^[ \t]*//\s*(.+)$", block, re.M)]
    for match in ENTRY.finditer(block):
        for at, text in comments:
            if at < match.start():
                group = text
        english, kannada = js_text(match.group(1)), js_text(match.group(2))
        if not HAS_KANNADA.search(kannada):
            continue
        rows.append({"where": f"Screen: {group}", "type": "screen", "en": english, "kn": kannada, "ref": "i18n:" + english})
    return rows


def readable_pattern(regex: str) -> str:
    """A pattern like ^(\\d+) days$ shown to a reviewer as '{1} days'."""
    count = [0]

    def slot(_match) -> str:
        count[0] += 1
        return "{" + str(count[0]) + "}"

    text = regex.strip("^$")
    text = re.sub(r"\((?:\?:)?[^()]*\)\??", slot, text)
    return text.replace("\\", "")


def readable_template(text: str) -> str:
    text = re.sub(r"\$\{translate\(m\[(\d)\]\)\}", r"{\1}", text)
    text = re.sub(r"\$\{m\[(\d)\] === \"Photo\" \? \"([^\"]+)\" : \"([^\"]+)\"\}", r"{\2 / \3}", text)
    return re.sub(r"\$\{m\[(\d)\]\}", r"{\1}", text)


def pattern_rows() -> list[dict]:
    source = I18N.read_text(encoding="utf-8")
    start = source.index("const PATTERNS = [")
    end = source.index("\n  ];", start)
    rows = []
    for text in source[start:end].split("\n    ["):
        if not HAS_KANNADA.search(text):
            continue
        pattern = re.match(r"\s*/(.+?)/,", text, re.S)
        kn = re.findall(r"`([^`]*[ಀ-೿][^`]*)`", text)
        if pattern and kn:
            rows.append({"where": "Sentence with numbers or names (template)", "type": "template (developer edits)",
                         "en": readable_pattern(pattern.group(1)), "kn": readable_template(" ".join(kn)),
                         "ref": "pattern:" + pattern.group(1)})
    return rows


def charter_rows() -> list[dict]:
    names = json.loads(CHARTER.read_text(encoding="utf-8")).get("kannada_names", {})
    return [{"where": "Office, department or complaint-type name", "type": "name", "en": en, "kn": kn, "ref": "charter:" + en}
            for en, kn in names.items()]


def voice_rows() -> list[dict]:
    sys.path.insert(0, str(ROOT / "complaint_tools"))
    from complaint_portal import voice, voice_agent  # noqa: WPS433

    def flat(name: str, value, path: str = ""):
        if isinstance(value, dict):
            for key, inner in value.items():
                yield from flat(name, inner, f"{path}.{key}" if path else str(key))
        elif isinstance(value, str):
            yield path, value

    rows = []
    sources = [(voice, "the helpline", ("GREETING", "MENU", "MORE", "BYE", "NOT_HEARD", "NO_ANSWER_BYE", "TOO_LONG_BYE", "DAYS_LINE")),
               (voice_agent, "the AI agent", ("GREETING", "SORRY_SWITCH", "REGISTERED_LINE"))]
    for module, who, names in sources:
        for name in names:
            value = getattr(module, name, None)
            if value is None:
                continue
            texts = dict(flat(name, value))
            for path, kn in texts.items():
                if "kn" not in path.split(".")[:1] and not path.startswith("kn"):
                    continue
                en_path = path.replace("kn", "en", 1)
                en = texts.get(en_path, "")
                rows.append({"where": f"Spoken by {who} ({name})", "type": "voice", "en": en, "kn": kn, "ref": "voice:" + kn})
    return rows


def all_rows() -> list[dict]:
    rows = screen_rows() + charter_rows() + voice_rows() + pattern_rows()
    for number, row in enumerate(rows, 1):
        row["id"] = f"K{number:04d}"
    return rows


def export(path: Path) -> None:
    rows = all_rows()
    table = [[r["id"], r["where"], r["type"], r["en"], r["kn"], "", "", ""] for r in rows]
    if path.suffix.lower() == ".csv":
        with path.open("w", encoding="utf-8-sig", newline="") as handle:
            writer = csv.writer(handle)
            writer.writerow(HEAD)
            writer.writerows(table)
    else:
        from openpyxl import Workbook
        from openpyxl.styles import Alignment, Font, PatternFill
        from openpyxl.worksheet.datavalidation import DataValidation

        book = Workbook()
        sheet = book.active
        sheet.title = "Kannada review"
        sheet.append(HEAD)
        for line in table:
            sheet.append(line)
        for cell in sheet[1]:
            cell.font = Font(bold=True, color="FFFFFF")
            cell.fill = PatternFill("solid", fgColor="1F4E79")
        for column, width in zip("ABCDEFGH", (8, 34, 16, 60, 60, 16, 60, 36)):
            sheet.column_dimensions[column].width = width
        for row in sheet.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = Alignment(wrap_text=True, vertical="top")
        sheet.freeze_panes = "A2"
        sheet.auto_filter.ref = sheet.dimensions
        rule = DataValidation(type="list", formula1='"OK,FIX"', allow_blank=True)
        sheet.add_data_validation(rule)
        rule.add(f"F2:F{len(table) + 1}")
        info = book.create_sheet("How to review")
        for line in (
            "Raichur Grievance Tracker: Kannada review",
            "",
            "Who: a native Kannada speaker, ideally someone who knows how Raichur district offices write and speak.",
            "How: read 'Kannada (draft)' next to the English. If it is right and natural, set Status to OK.",
            "If it is wrong, stiff or not how people in Raichur say it, set Status to FIX and write the better line in 'Corrected Kannada'.",
            "Voice lines ('Spoken by the helpline') are read aloud by a speech engine: prefer short, plain, spoken Kannada.",
            "Keep words in {braces}, like {days} and {date}, exactly as they are.",
            "Check office, department and complaint-type names against what the Raichur offices actually call themselves.",
            "Do not edit the 'ID', 'English' or 'Kannada (draft)' columns. Send the file back; the developer applies it with tools/kannada_review.py apply.",
        ):
            info.append([line])
        info.column_dimensions["A"].width = 140
        book.save(path)
    print(f"{len(rows)} lines written to {path}")


def read_sheet(path: Path) -> list[dict]:
    if path.suffix.lower() == ".csv":
        with path.open(encoding="utf-8-sig", newline="") as handle:
            return list(csv.DictReader(handle))
    from openpyxl import load_workbook

    sheet = load_workbook(path, data_only=True)["Kannada review"]
    header = [cell.value for cell in sheet[1]]
    return [dict(zip(header, [("" if v is None else str(v)) for v in row])) for row in sheet.iter_rows(min_row=2, values_only=True)]


def apply(path: Path) -> None:
    drafts = {r["id"]: r for r in all_rows()}
    i18n = I18N.read_text(encoding="utf-8")
    charter = CHARTER.read_text(encoding="utf-8")
    voice = VOICE.read_text(encoding="utf-8")
    agent = AGENT.read_text(encoding="utf-8")
    done, by_hand = 0, []
    for row in read_sheet(path):
        fixed = (row.get("Corrected Kannada") or "").strip()
        draft = drafts.get(row.get("ID", ""))
        if not fixed or not draft:
            continue
        if draft["kn"] != (row.get("Kannada (draft)") or "").strip():
            by_hand.append((row["ID"], "the draft changed since this sheet was made; export a new sheet"))
            continue
        old, kind = draft["kn"], draft["type"]
        if kind == "screen":
            entry = re.compile(r'("' + re.escape(js_literal(draft["en"])) + r'":\s*")' + re.escape(js_literal(old)) + '"')
            new_text, count = entry.subn(lambda m: m.group(1) + js_literal(fixed) + '"', i18n)
            if count:
                i18n, done = new_text, done + 1
                continue
        elif kind == "name":
            needle = json.dumps(old, ensure_ascii=False)
            if charter.count(needle) == 1:
                charter, done = charter.replace(needle, json.dumps(fixed, ensure_ascii=False)), done + 1
                continue
        elif kind == "voice":
            needle = old.replace("\\", "\\\\").replace('"', '\\"')
            new_text = fixed.replace(chr(34), chr(92) + chr(34))
            if voice.count(f'"{needle}"') == 1:
                voice, done = voice.replace(f'"{needle}"', f'"{new_text}"'), done + 1
                continue
            if agent.count(f'"{needle}"') == 1:
                agent, done = agent.replace(f'"{needle}"', f'"{new_text}"'), done + 1
                continue
        by_hand.append((row["ID"], f"{kind}: edit by hand: {draft['en'][:60]} -> {fixed[:60]}"))
    I18N.write_text(i18n, encoding="utf-8")
    CHARTER.write_text(charter, encoding="utf-8")
    VOICE.write_text(voice, encoding="utf-8")
    AGENT.write_text(agent, encoding="utf-8")
    print(f"{done} corrections applied.")
    for ident, why in by_hand:
        print(f"  {ident}: {why}")


def main(argv: list[str]) -> int:
    if len(argv) >= 2 and argv[1] == "export":
        export(Path(argv[2]) if len(argv) > 2 else ROOT / "Kannada_review_sheet.xlsx")
        return 0
    if len(argv) >= 3 and argv[1] == "apply":
        apply(Path(argv[2]))
        return 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
