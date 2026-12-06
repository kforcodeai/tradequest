#!/usr/bin/env python3
"""Render authored plan registers and inventory upstream sources. No external I/O."""
from pathlib import Path
import argparse
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
DATE = '2026-11-08'


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2) + '\n'


def collect():
    metadata = json.loads((ROOT/'registers/stage-plans.json').read_text())['stages']
    analysis = {}
    for line in (ROOT/'registers/question-analysis.tsv').read_text().splitlines():
        key, status, answered, remaining = line.split('\t')
        if key in analysis:
            raise ValueError(f'duplicate authored question {key}')
        analysis[key] = (status, answered, remaining)
    questions, checks, outputs = [], [], {}
    stage_rows = []
    for m in metadata:
        n = m['stage']
        source = REPO/f'workflow/build/stages/stage-{n:02}.md'
        text = source.read_text()
        found = list(re.finditer(r'^\*\*(W\d+\.\d+)\. (.*?)\*\*\n', text, re.M))
        card = text.split('### Stage card', 1)[1].split('### Conflicts', 1)[0]
        bullets = re.findall(r'^- (.+)$', card, re.M)
        if len(bullets) != len(m['implementation_steps']):
            raise ValueError(f'S{n} has {len(bullets)} source checks but {len(m["implementation_steps"])} plans')
        sq = []
        for i, match in enumerate(found):
            key, title = match.groups()
            body = text[match.end():found[i+1].start() if i+1 < len(found) else text.index('### Stage card')]
            labels = re.match(r'\*([^\n]+?)\*', body)
            status, answered, remaining = analysis.pop(key)
            row = dict(id=key, stage=n, question=title, source=f'workflow/ep-workflow.md#{key.lower().replace(".", "-")}',
                       source_labels=labels.group(1) if labels else '', source_status=status,
                       already_answered=answered, implementation_and_unanswered=remaining,
                       implementation_status='PLANNED_NOT_BUILT', plan=f'stages/stage-{n:02}.md#{key.lower().replace(".", "-")}',
                       decision_ids=m['decision_ids'], acceptance_ids=m['acceptance_ids'], work_packages=m['work_packages'])
            questions.append(row); sq.append(row)
        sc = []
        for i, (original, implementation) in enumerate(zip(bullets,m['implementation_steps']),1):
            row = dict(id=f'S{n:02}-C{i:02}', stage=n, source=f'workflow/build/stages/stage-{n:02}.md', source_check=original,
                       implementation=implementation, implementation_status='PLANNED_NOT_BUILT',
                       plan=f'stages/stage-{n:02}.md#s{n:02}-c{i:02}', acceptance_ids=m['acceptance_ids'])
            checks.append(row); sc.append(row)
        md = f'# S{n} — {m["title"]}\n\n'
        md += f'**Source:** [workflow S{n}](../../workflow/ep-workflow.md#s{n}); [editable source](../../workflow/build/stages/stage-{n:02}.md). **Status:** planned, not implemented.\n\n'
        md += f'**Feasibility:** {m["feasibility"]}\n\n'
        md += '**Inputs:** ' + ', '.join(m['data_ids']) + ' in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.\n\n'
        md += '**Work packages:** ' + ', '.join(m['work_packages']) + ' in the [delivery roadmap](../09-delivery-roadmap.md).\n\n'
        md += '**Open decisions:** ' + ', '.join(f'[{d}](../10-decisions.md#{d.lower()})' for d in m['decision_ids']) + '. Numeric choices and source variants remain proposals until resolved.\n\n'
        md += '**Acceptance:** ' + ', '.join(m['acceptance_ids']) + ' in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.\n\n'
        md += '## Implement every stage-card check\n\nThe quoted workflow checks are mapped one-to-one below. The implementation text is this plan\'s engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.\n\n'
        for c in sc:
            md += f'<a id="{c["id"].lower()}"></a>\n\n### {c["id"]}\n\n**Workflow check:** {c["source_check"]}\n\n**Implementation:** {c["implementation"]}\n\n'
        md += '## Question-by-question disposition\n\nStatus describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.\n\n'
        for q in sq:
            md += f'<a id="{q["id"].lower().replace(".", "-")}"></a>\n\n### {q["id"]} — {q["question"]}\n\n'
            md += f'**{q["source_status"]}.** {q["already_answered"]} [Source answer](../../{q["source"]}).\n\n'
            md += f'**Implementation / still needed:** {q["implementation_and_unanswered"]}\n\n'
        outputs[ROOT/f'stages/stage-{n:02}.md'] = md
        stage_rows.append((n,m['title'],len(sq),len(sc)))
    if analysis:
        raise ValueError(f'Extra authored questions: {sorted(analysis)}')
    outputs[ROOT/'registers/workflow-requirements.json'] = dump(dict(as_of=DATE, scope='all_workflow_questions', requirements=questions))
    outputs[ROOT/'registers/stage-checks.json'] = dump(dict(as_of=DATE, scope='all_stage_card_bullets', checks=checks))
    index = '# Stage implementation plans\n\nEvery stage includes data dependencies, feasibility, open decisions, work packages, acceptance scenarios, one implementation per operational checklist bullet, and an individual disposition for each W-question. [Return to plan](../README.md).\n\n| Stage | Questions | Checklist checks |\n|---|---:|---:|\n'
    for n,title,nq,nc in stage_rows:
        index += f'| [S{n} — {title}](stage-{n:02}.md) | {nq} | {nc} |\n'
    outputs[ROOT/'stages/README.md'] = index
    answers=[]
    for p in sorted((REPO/'answers').glob('topic-*.md')):
        text=p.read_text(); found=list(re.finditer(r'^\*\*(Q\d+)\. (.*?)\*\*\s*\n',text,re.M))
        for i,match in enumerate(found):
            end=found[i+1].start() if i+1<len(found) else text.find('## Agent implementation')
            body=text[match.end():end if end>=0 else len(text)]
            label=re.match(r'\*([^\n]+?)\*',body)
            answers.append(dict(id=match.group(1),question=match.group(2),topic=p.stem,
                                source=str(p.relative_to(REPO)),source_line=text[:match.start()].count('\n')+1,
                                source_labels=label.group(1) if label else None,
                                audit_scope='structural_inventory_only; topic implementation notes reviewed; selected bodies checked',
                                source_body_sha256=hashlib.sha256(body.encode()).hexdigest()))
    outputs[ROOT/'registers/answer-inventory.json']=dump(dict(as_of=DATE,semantic_audit_of_all_answers=False,answers=answers))
    manifest=[]
    for base in ['README.md','question-bank.md','workflow','answers','blogs','guides','videos','scripts']:
        b=REPO/base
        candidates=[b] if b.is_file() else sorted(x for x in b.rglob('*') if x.is_file() and x.suffix in ['.md','.json','.py'])
        for p in candidates:
            rel=str(p.relative_to(REPO))
            role='inventory_only_not_reaudited'
            if rel.startswith('workflow/build/stages/') or rel in ['README.md','workflow/README.md','workflow/operating-guide.md','workflow/review.md','workflow/build/head.md','answers/README.md','answers/agent-contract.md','answers/policy-parameters.json','answers/india-market-reference.md','blogs/README.md','blogs/source-register.md']:
                role='reviewed_for_this_plan'
            elif rel.startswith('answers/topic-'):
                role='implementation_notes_reviewed; targeted_body_checks_only'
            manifest.append(dict(path=rel,sha256=hashlib.sha256(p.read_bytes()).hexdigest(),bytes=p.stat().st_size,review_scope=role))
    outputs[ROOT/'registers/source-manifest.json']=dump(dict(as_of=DATE,git_commit=None,git_status='not_a_git_repository_at_review',sources=manifest))
    status={}
    for q in questions:status[q['source_status']]=status.get(q['source_status'],0)+1
    report=f'''# Coverage and verification\n\nGenerated from authored planning registers and the current source files. These counts establish traceability, not factual support, profitability or a working application.\n\n| Scope | Count | Treatment |\n|---|---:|---|\n| Workflow stages | {len(metadata)} | Each has a dedicated plan |\n| W-question requirements | {len(questions)} | Each has source status, already-answered summary and implementation/unanswered disposition |\n| Operational stage-card checks | {len(checks)} | One-to-one source check → concrete implementation |\n| Q-answer inventory | {len(answers)} | Structural inventory only; not a fresh semantic audit of every answer |\n| Policy parameters | 29 | Every parameter mapped to a decision and owner; all remain unset |\n| Open implementation decisions | 40 | Question, proposed answer, role, gate and closure evidence |\n| Planned acceptance scenarios | 40 | Future application validation obligations |\n\n## Source-answer disposition\n\n'''
    report+='| Status | Questions |\n|---|---:|\n'+''.join(f'| {key} | {status.get(key,0)} |\n' for key in ['Answered','Partial','Conflict','Open','Reference'])
    report+='''\n`Answered` means a useful source principle exists, not that software is built. All requirement implementation statuses remain `PLANNED_NOT_BUILT`. All account policy values remain null.\n\n## Delayed-EP extension — 9 November 2026\n\nThe [delayed-EP plan](delayed-ep/README.md) adds 60 individually answered planning questions, 32 planned acceptance scenarios, 12 open decisions, a proposed research profile, all 15 stage mappings and all 29 policy mappings. These extension counts are separate from the original workflow/shared counts above. The [question map](delayed-ep/question-map.json) records source W references, current answers, remaining evidence and acceptance/decision links. Its profile remains unvalidated with execution disabled.\n\n## Rebuild and verify\n\nRun from the repository root with Python 3.9+; the planning tools use only the standard library.\n\n```sh\npython3 -I implementation-plan/tools/build_plan.py --check\npython3 -I implementation-plan/tools/validate_plan.py\npython3 -I workflow/build/assemble.py --check\n```\n\nEdit `registers/question-analysis.tsv` and `registers/stage-plans.json` for authored stage content. `build_plan.py --write` renders stage documents, regenerates source/answer inventories and refreshes this report. Inspect source drift before writing: a rebuild updates hashes but does not itself mean changed source claims were reviewed. Edit global documents and decision/policy JSON deliberately; do not interpret a documentation rebuild as policy adoption. Delayed-EP documents, research profile and question map are authored separately; maintain the map when its questions change.\n\nThe validator checks exact W/checklist/parameter coverage, unique IDs, required content, known decision/test/work-package references, source hashes, current generated files and local Markdown links/anchors. It also checks delayed question/scenario/decision traceability, stage/policy mappings and planning-only profile invariants. It does not fetch every external link, compare every prose formula with JSON or prove that citations substantiate claims.\n\nVerification results for this pass are recorded in [verification.md](verification.md). No strategy backtest, vendor benchmark, financial-extraction evaluation, broker integration or live execution test was performed.\n'''
    report+='''\n## Source enrichment — 9 November 2026\n\nThe [Hindi source review](delayed-ep/08-hindi-transcript-review.md) adds 30 exact-span claims against all 43 paragraphs of the supplied transcript. The [Stockbee notes](delayed-ep/09-stockbee-source-notes.md) cover four requested posts, three retrieved automatic-caption sets and nine visually inspected scanner screenshots. The [Indian adaptation](delayed-ep/10-indian-market-adaptation.md) adds 12 planned source/India scenarios.\n\nThe new sources prioritize post-reaction continuation/pullback research, not a mandatory quiet initial reaction. The earlier numeric DR profile remains a comparator; the separate source-informed draft explicitly retains unresolved rules and cannot compile for execution. All 60 questions have latest-source assessments/references. The validator checks local source hashes, caption/paragraph integrity, claim spans, source-update references and disabled/incomplete draft state. It does not validate economic claims or certify caption accuracy.\n'''
    report+='''\n## Additional TradeTM workshop — 9 November 2026\n\nThe [earnings-masterclass notes](delayed-ep/11-tradetm-earnings-masterclass.md) cover the additional user-linked video `oE3m5JR-9T0`: one 86:40 source with 1,116 English and 1,116 Hindi caption segments, 18 timestamped observations and 8 planned implementation cases. Its Day-0 replay informs shared controls without silently replacing the delayed daily profile. The additional-video manifest, caption hashes, observation windows, question/decision/case references and notes are validated locally. Track labels and source statistics are not independently certified.\n'''
    report+='''\n## Selection and risk lessons — 9 November 2026\n\nThe [stock-selection notes](delayed-ep/12-tradetm-stock-selection.md) add 965 English and 965 Hindi caption segments, 20 timed observations and 10 planned cases. The [risk/returns/sizing audit](delayed-ep/13-tradetm-risk-returns-sizing.md) adds 792 English automatic-caption segments, 16 timed observations and 12 planned cases; no original Hindi track was available.\n\nAt the selection/risk checkpoint, the additional-video registry covered three TradeTM lessons with 54 observations and 30 planned cases in total. Exact persistence/ranking rules, economic results and source spreadsheets remain unverified. Generic stock selection does not establish an earnings catalyst, and utilization/leverage goals are not account settings. The shared source-informed draft remains incomplete with execution disabled.\n'''
    report+='''\n## Bar-by-bar replay — 9 November 2026\n\nThe [multi-session replay notes](delayed-ep/14-tradetm-bar-by-bar-replay.md) add the requested video `15U7i2wwQlI`: 857 English and 857 Hindi caption segments, 20 timed observations and 12 planned cases. Source review adds anticipation/confirmation, inactivity, fresh-demand and retry questions; it does not supply a complete scanner or daily entry policy. An official NSE circular separately verifies the Sunday Budget session used as a proposed calendar fixture.\n\nAt the replay checkpoint, the additional-video registry covered four TradeTM lessons: 3,730 English and 2,938 Hindi segments, 74 observations and 42 planned cases. Fifty-six delayed-EP questions link to the replay observations. All four lessons share source lineage; neither caption integrity nor a selected historical winner validates comparative expectancy. Actual account values remain unset and execution is disabled.\n'''
    report+='''\n## Personalized system review — 9 November 2026\n\nThe [personalized trading-system review](delayed-ep/15-tradetm-personalized-system.md) adds requested video `uAL_mrz95z4`: a 2:30:29 session with 1,882 Hindi caption segments, 36 timed observations and 18 planned cases. All 60 delayed-EP questions link to relevant observations. No original English caption track was listed; a YouTube translation request failed with IpBlocked, and the failure is retained rather than inventing an English transcript. The full available Hindi text was reviewed using a romanized reading aid with original-script checks of critical passages.\n\nAt the personalized-system checkpoint, the additional-video registry covered five TradeTM sources: 3,730 English and 4,820 Hindi segments, 110 observations and 60 planned cases. Validation checks each observation against its declared caption file and supports a Hindi primary track while preserving earlier English/bilingual checks. Failed translation evidence is hashed and linked. The new review specifies readiness handoffs, watchlist reconciliation, joint sizing, management-tranche and calendar/feedback obligations; personal risk/return goals remain source examples. Exact daily strategy fields and actual account settings remain unset; no live automation or orders were activated.\n'''
    report+='''\n## Exit rules and anchor timing — 9 November 2026\n\nThe [exit-rules review](delayed-ep/16-tradetm-exit-rules-and-discretion.md) adds requested video `DvJdxlD6VOo`: 572 Hindi automatic-caption segments, 18 observations and 10 planned cases, linked to 46 delayed questions. English was not retrieved; no translation is represented as available. The [anchor/entry review](delayed-ep/17-tradetm-anchors-and-entry-timing.md) adds requested video `dasgSFjHIFI`: 1,150 English and 1,150 Hindi caption segments, 28 observations and 14 planned cases, linked to all 60 delayed questions. Source review clarifies that delayed opportunities can begin next session, while exact eligibility/structure/clock rules remain open.\n\nThe additional-video registry now covers seven TradeTM sources: 4,880 English and 6,542 Hindi segments, 156 timed observations and 84 planned cases. The new cases cover bounded management review, truthful exit/re-entry accounting, resting-order requalification, attended/unattended execution and higher-timeframe lookahead. Official broker and TradingView documentation was consulted for capability/clock boundaries. Source narratives, calibrated probabilities, exact chart/fill identities and comparative profitability remain unverified; all account settings remain unset and execution disabled.\n'''
    report+='''\n## Opening EP execution review — 15 November 2026\n\nThe [opening-execution review](delayed-ep/19-tradetm-opening-ep-execution.md) adds requested video `1Li8jtUP6VI`: a 54:50 TradeTM replay discussion published 13 November, with 654 English and 654 Hindi caption segments, 24 timed observations, 12 planned cases and six proposed untested research questions. Fifty-one delayed-EP questions link to relevant evidence. English was read in full, with critical Hindi spot-checks; audio/charts, actual replay dates, prices, fills and historical bands remain unverified. Raw final-caption timing exceeds metadata by 1.599 seconds and is preserved.\n\nThe registry now covers eight TradeTM lessons: 5,534 English and 7,196 Hindi segments, 180 timed observations and 96 planned cases. The latest source distinguishes momentum strength, executable entry location and finite attention; it raises circuit-headroom, trend/holding-fit, trail/add and late-entry questions. Its opening-minute examples do not become delayed daily defaults. Both researcher versions retain the existing-rules-first loop and complete logs; source proposals are not measured improvements. The executable pilot, actual account settings and disabled-execution state are unchanged.\n'''
    outputs[ROOT/'coverage.md']=report
    return outputs


def main():
    parser=argparse.ArgumentParser();group=parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--write',action='store_true');group.add_argument('--check',action='store_true')
    args=parser.parse_args();outputs=collect();changed=[]
    for p,content in outputs.items():
        if not p.exists() or p.read_text()!=content:
            changed.append(str(p.relative_to(ROOT)))
    if args.write:
        for p,content in outputs.items():
            p.parent.mkdir(parents=True,exist_ok=True);temp=p.with_suffix(p.suffix+'.tmp');temp.write_text(content);temp.replace(p)
        print(f'Rendered {len(outputs)} artifacts; {len(changed)} changed')
    elif changed:
        print('STALE: '+', '.join(changed));return 1
    else:print(f'OK: {len(outputs)} generated artifacts current')
    return 0

if __name__=='__main__':sys.exit(main())
