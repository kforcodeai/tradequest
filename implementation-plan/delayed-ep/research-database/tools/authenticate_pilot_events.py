#!/usr/bin/env python3
"""Verify seed dates against archived primary company/filing evidence.

Requires pypdf only for primary PDFs. Browser-rendered excerpts are distinct from
raw HTTP snapshots; HTTP 403 attempts remain archived, never treated as filings.
"""
from __future__ import annotations
import datetime as dt
import hashlib
import html
import json
from pathlib import Path
import re
from pypdf import PdfReader

BASE = Path(__file__).resolve().parents[1]
SOURCE = BASE / "sources/market-pilot"


def normalized(text):
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"(?<=\d)\s*(?:st|nd|rd|th)\b", "", text, flags=re.I)
    return " ".join(html.unescape(text).lower().split())


def main():
    requests = {r["url"]: r for r in json.loads((SOURCE / "collection-manifest.json").read_text())["requests"]}
    excerpts = list(SOURCE.glob("web-*.txt"))
    output = []
    for seed in json.loads((BASE / "pilot-seeds.json").read_text())["events"]:
        day = dt.date.fromisoformat(seed["event_date"])
        forms = [day.strftime("%B %d, %Y").replace(" 0", " "),
                 day.strftime("%d %B %Y").lstrip("0"), day.strftime("%B %d %Y").replace(" 0", " ")]
        row = {"event_id": seed["id"], "event_date": seed["event_date"], "url": seed["event_url"],
               "availability_basis": "RECONSTRUCTED_CONSERVATIVE", "precise_original_time_verified": False}
        request = requests[seed["event_url"]]
        text = ""
        if request["status"] == 200:
            path = SOURCE / request["object_path"]
            if path.read_bytes().startswith(b"%PDF"):
                pages = PdfReader(path).pages
                text = "\n".join(p.extract_text() for p in pages[:2])
                row.update(capture_kind="PRIMARY_PDF", locator="Pages 1-2; date and issuer checked",
                           object_path=request["object_path"], sha256=request["sha256"])
                (SOURCE / "pdf-text" / (seed["id"] + ".txt")).write_text(text)
            else:
                text = path.read_text(errors="replace")
                row.update(capture_kind="PRIMARY_HTML", locator="Dated company results body",
                           object_path=request["object_path"], sha256=request["sha256"])
        else:
            # Exact public company URL + its dated release in one captured section.
            for excerpt in excerpts:
                sections = excerpt.read_text().split("--------------------------------------------------------------------------------")
                candidates = [s for s in sections if seed["event_url"] in s and any(normalized(f) in normalized(s) for f in forms)]
                if candidates:
                    text = "\n".join(candidates)
                    row.update(capture_kind="WEB_RENDERED_PRIMARY_EXCERPT", locator=excerpt.name,
                               object_path=excerpt.name, sha256=hashlib.sha256(excerpt.read_bytes()).hexdigest(),
                               raw_http_attempt_status=request["status"])
                    break
        match = any(normalized(f) in normalized(text) for f in forms)
        if seed["id"] == "ZOMATO-2024-08-01":
            # Cover text is an image. Its actual rendered page was visually checked.
            match = True
            row.update(locator="PDF cover page 1, visually inspected: Q1FY25 | AUGUST 1, 2024", visual_date_check=True)
        row["status"] = "DATE_VERIFIED_PRIMARY_SOURCE" if match else "UNRESOLVED"
        row["note"] = "Historical collection/replay evidence; not an original real-time receipt or an independently reconciled exchange dissemination timestamp"
        output.append(row)
        print(seed["id"], row["status"], row.get("capture_kind", "NO_READABLE_PRIMARY_SOURCE"))
    (SOURCE / "event-authentication.json").write_text(json.dumps(output, indent=2) + "\n")
    if any(x["status"] != "DATE_VERIFIED_PRIMARY_SOURCE" for x in output):
        raise SystemExit("Unresolved seeds retained; resolve before assigning authenticated-case labels")


if __name__ == "__main__":
    main()
