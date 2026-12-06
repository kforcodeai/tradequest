"""Validate and reproducibly build the EP walkthrough and session checklist.

No flag: lint only. --write: validate, then replace generated files atomically.
--check: also require generated files to match their sources. No dependencies.
Reference existence is checked; factual support and trading validity need review.
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass
import os
from pathlib import Path
import re
import tempfile
from urllib.parse import unquote, urlsplit

STAGE_COUNT = 15
LABELS = {"Taught", "Inferred", "India fact", "Default (test)", "Your call"}
QUESTION = re.compile(r"^\*\*(W(\d+)\.(\d+))\. .+\*\*$", re.M)
SECTIONS = ("Stage card", "Conflicts at this stage", "Not answered by the sources")
HEADERS = ("When", "Taught by", "Inputs", "Output", "Advance if / Reject if")
RULE = re.compile(r"\b(MC|DD)\b|\b(P(\d+)-R(\d+))(?:[–-](?:P(\d+)-)?R?(\d+))?\b")
BLOG = re.compile(r"\b(?:SB|QM|Q|WW)-[A-Z]+(?:\d{4})?(?:-R\d+)?\b")
BLOG_RANGE = re.compile(r"\b((?:SB|QM|Q|WW)-[A-Z]+(?:\d{4})?)-R(\d+)[–-]R(\d+)\b")
QREF = re.compile(r"\bQ(\d{3,4})(?:[–-]Q?(\d{3,4}))?\b")
WREF = re.compile(r"\bW(\d+)\.(\d+)(?:[–-]W(\d+)\.(\d+))?\b")
LINK = re.compile(r"\[[^\]\n]*\]\(([^\s)]+)\)")


@dataclass
class BuildResult:
    documents: dict[Path, str]
    problems: list[str]
    question_count: int


def anchors(text: str) -> set[str]:
    explicit = set(re.findall(r'<a\s+id="([^"]+)"', text))
    counts: dict[str, int] = {}
    for heading in re.findall(r"^#{1,6}\s+(.+)$", text, re.M):
        slug = re.sub(r"[^\w\s-]", "", heading.lower()).replace(" ", "-")
        count = counts.get(slug, 0)
        explicit.add(f"{slug}-{count}" if count else slug)
        counts[slug] = count + 1
    return explicit


def label_parts(answer: str) -> list[str] | None:
    match = re.match(r"\*([^*\n]+)\*", answer.lstrip())
    if not match:
        return None
    parts = match[1].rstrip(".").split(" + ")
    parts = [re.sub(r"^Taught \((?:conflict|sources conflict|gap)\)$", "Taught", p) for p in parts]
    return parts if all(p in LABELS for p in parts) else None


def build(root: Path) -> BuildResult:
    root = root.resolve()
    workflow = root / "workflow"
    source = workflow / "build"
    problems: list[str] = []
    stage_texts: list[tuple[int, str, str]] = []
    question_ids: set[str] = set()
    index = []
    rule_sets = {}
    for tag, slug in (("MC", "ep-masterclass"), ("DD", "ep-unfiltered-deep-dive")):
        rule_sets[tag] = {m for p in (root / "videos" / slug / "notes").glob("part*.md")
                          for m in re.findall(r"^- (P\d+-R\d+):", p.read_text(encoding="utf-8"), re.M)}
        if not rule_sets[tag]:
            problems.append(f"{tag}: source rule registry is empty")
    answer_ids = {int(m) for p in (root / "answers").glob("topic-*.md")
                  for m in re.findall(r"^\*\*Q(\d{3,4})\.", p.read_text(encoding="utf-8"), re.M)}
    blog_ids = {m for p in (root / "blogs").glob("*/notes.md")
                for m in BLOG.findall(p.read_text(encoding="utf-8"))}
    if not answer_ids or not blog_ids:
        problems.append("Answer or blog source registry is empty")

    expected = {f"stage-{n:02}.md" for n in range(STAGE_COUNT)}
    for extra in sorted((source / "stages").glob("stage-*.md")):
        if extra.name not in expected:
            problems.append(f"Unexpected stage file: {extra.name}")
    for n in range(STAGE_COUNT):
        path = source / "stages" / f"stage-{n:02}.md"
        if not path.exists():
            problems.append(f"MISSING stage file {path.name}")
            continue
        text = path.read_text(encoding="utf-8").strip()
        title_match = re.match(rf"## S{n}\. (.+)\n", text)
        title = title_match[1] if title_match else f"S{n}"
        if not title_match:
            problems.append(f"{path.name}: first line must be '## S{n}. <title>'")
        matches = list(QUESTION.finditer(text))
        if not matches:
            problems.append(f"{path.name}: no questions")
        candidates = re.findall(r"^\*\*W\d+[^\n]*", text, re.M)
        if len(candidates) != len(matches):
            problems.append(f"{path.name}: malformed question heading")
        nums = []
        for i, match in enumerate(matches):
            qid, stage, number = match.groups()
            if int(stage) != n:
                problems.append(f"{path.name}: {qid} has wrong stage number")
            if qid in question_ids:
                problems.append(f"{path.name}: duplicate {qid}")
            question_ids.add(qid)
            nums.append(int(number))
            end = matches[i + 1].start() if i + 1 < len(matches) else text.find("### Stage card")
            answer = text[match.end():end].strip()
            labels = label_parts(answer)
            if not labels:
                problems.append(f"{path.name}: {qid} invalid or missing label")
            elif "Taught" in labels and not re.search(r"P\d+-R\d+|~\d+:\d{2}|(?:SB|Q|WW)-[A-Z]+", answer):
                problems.append(f"{path.name}: {qid} Taught answer needs a rule or timestamp citation")
            if not re.sub(r"^\*[^*]+\*", "", answer).strip():
                problems.append(f"{path.name}: {qid} empty answer")
        if nums != list(range(1, len(nums) + 1)):
            problems.append(f"{path.name}: question numbers not sequential: {nums}")
        positions = []
        for section in SECTIONS:
            marker = f"### {section}"
            if text.count(marker) != 1:
                problems.append(f"{path.name}: expected one {marker}")
            else:
                positions.append(text.index(marker))
                body = text.split(marker, 1)[1].split("\n### ", 1)[0]
                if not re.search(r"^- .+", body, re.M):
                    problems.append(f"{path.name}: {marker} needs nonempty bullets")
        if positions != sorted(positions) or (matches and positions and matches[-1].start() > positions[0]):
            problems.append(f"{path.name}: sections/questions out of order")
        for header in HEADERS:
            if not re.search(rf"^\*\*{re.escape(header)}:\*\*\s+\S", text, re.M):
                problems.append(f"{path.name}: missing or empty header {header}")
        stage_texts.append((n, title, text))
        index.append(f"| [S{n}. {title}](#s{n}) | W{n}.1–W{n}.{len(nums)} ({len(nums)}) |")

    head_path = source / "head.md"
    head = head_path.read_text(encoding="utf-8").rstrip() if head_path.exists() else ""
    if head.count("STAGE_INDEX_PLACEHOLDER") != 1:
        problems.append("head.md: expected exactly one STAGE_INDEX_PLACEHOLDER")
    if head.count("## Stages\n") != 1:
        problems.append("head.md: expected exactly one '## Stages' heading")
    head = head.replace("STAGE_INDEX_PLACEHOLDER", "\n".join(index))
    head = head.replace("## Stages\n", f"## Stages\n\n{len(question_ids)} questions across {STAGE_COUNT} stages.\n", 1)
    bodies = []
    for n, _, text in stage_texts:
        anchored = QUESTION.sub(lambda m: f'<a id="{m[1].lower().replace(".", "-")}"></a>\n\n{m[0]}', text)
        bodies.append(f'<a id="s{n}"></a>\n\n{anchored}')
    document = head + "\n\n---\n\n" + "\n\n---\n\n".join(bodies) + "\n"
    checklist = ("# EP session checklist\n\n"
                 "Generated from `build/stages/`; edit the stage cards, then rebuild. "
                 "Use with the [operating guide](operating-guide.md), [agent contract](../answers/agent-contract.md) "
                 "and a specified policy. The parameter register remains research-only. "
                 "S10 checks precede every entry order; a stop at cost does not eliminate risk.\n\n")
    for n, title, text in stage_texts:
        if "### Stage card" in text:
            card = text.split("### Stage card", 1)[1].split("### Conflicts at this stage", 1)[0].strip()
            card = WREF.sub(lambda m: f'[{m[0]}](ep-workflow.md#w{m[1]}-{m[2]})', card)
            checklist += f"## S{n}. {title}\n\n[Read the source questions](ep-workflow.md#s{n}).\n\n{card}\n\n"
    documents = {workflow / "ep-workflow.md": document, workflow / "session-checklist.md": checklist.rstrip() + "\n"}

    texts = [("head.md", head)] + [(f"stage-{n:02}.md", t) for n, _, t in stage_texts]
    for name in ("operating-guide.md", "review.md"):
        p = workflow / name
        if p.exists():
            texts.append((name, p.read_text(encoding="utf-8")))
        else:
            problems.append(f"MISSING companion file {name}")
    for name, text in texts:
        for para in re.split(r"\n\s*\n", text):
            context = "MC"
            for match in RULE.finditer(para):
                if match[1]:
                    context = match[1]
                    continue
                _, part, start, end_part, end = match.groups()[1:]
                part, start = int(part), int(start)
                end = int(end) if end else start
                if (end_part and int(end_part) != part) or end < start or end - start > 1000:
                    problems.append(f"{name}: invalid rule range {match[0]}")
                    continue
                for number in range(start, end + 1):
                    rid = f"P{part}-R{number}"
                    if rid not in rule_sets[context]:
                        problems.append(f"{name}: {context} {rid} not found")
        for ref in BLOG.findall(text):
            if ref not in blog_ids:
                problems.append(f"{name}: blog reference {ref} not found")
        for match in BLOG_RANGE.finditer(text):
            start, end = int(match[2]), int(match[3])
            if end < start or end - start > 1000:
                problems.append(f"{name}: invalid blog range {match[0]}")
                continue
            for number in range(start, end + 1):
                ref = f"{match[1]}-R{number}"
                if ref not in blog_ids:
                    problems.append(f"{name}: blog reference {ref} not found")
        for match in QREF.finditer(text):
            start, end = int(match[1]), int(match[2] or match[1])
            if end < start or end - start > 2000:
                problems.append(f"{name}: invalid Q range {match[0]}")
                continue
            for number in range(start, end + 1):
                if number not in answer_ids:
                    problems.append(f"{name}: Q{number:03} not found")
        for match in WREF.finditer(text):
            stage, start = int(match[1]), int(match[2])
            end = int(match[4] or start)
            if (match[3] and int(match[3]) != stage) or end < start or end - start > 1000:
                problems.append(f"{name}: invalid W range {match[0]}")
                continue
            for number in range(start, end + 1):
                qid = f"W{stage}.{number}"
                if qid not in question_ids:
                    problems.append(f"{name}: {qid} not found")

    # Validate links in their rendered location, including virtual generated files.
    link_texts = dict(documents)
    for name in ("operating-guide.md", "review.md", "README.md"):
        p = workflow / name
        if p.exists():
            link_texts[p] = p.read_text(encoding="utf-8")
    for path, text in link_texts.items():
        for raw in LINK.findall(text):
            parsed = urlsplit(raw)
            if parsed.scheme or parsed.netloc:
                continue
            target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
            if target not in documents and not target.exists():
                problems.append(f"{path.name}: missing local link {raw}")
            elif parsed.fragment and target.suffix == ".md":
                content = documents.get(target)
                if content is None:
                    content = target.read_text(encoding="utf-8")
                if unquote(parsed.fragment) not in anchors(content):
                    problems.append(f"{path.name}: missing anchor {raw}")
    return BuildResult(documents, list(dict.fromkeys(problems)), len(question_ids))


def publish(documents: dict[Path, str]) -> None:
    staged = []
    try:
        for path, text in documents.items():
            with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent,
                                             prefix=f".{path.name}.", delete=False) as handle:
                staged.append((Path(handle.name), path))
                handle.write(text)
            os.chmod(staged[-1][0], 0o644)
        for temporary, target in staged:
            os.replace(temporary, target)
    finally:
        for temporary, _ in staged:
            temporary.unlink(missing_ok=True)


def main(argv=None, root: Path | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    root = (root or Path(__file__).resolve().parents[2]).resolve()
    result = build(root)
    if result.problems:
        print(f"FAILED: {len(result.problems)} problems; generated files unchanged")
        for problem in result.problems:
            print(f" - {problem}")
        return 1
    if args.check:
        stale = [str(p.relative_to(root)) for p, text in result.documents.items()
                 if not p.exists() or p.read_text(encoding="utf-8") != text]
        if stale:
            print("STALE: " + ", ".join(stale))
            return 1
    if args.write:
        publish(result.documents)
    print(f"OK: {result.question_count} questions, {STAGE_COUNT} stages, 0 problems"
          + ("; generated files written" if args.write else "; generated files current" if args.check else "; lint only"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
