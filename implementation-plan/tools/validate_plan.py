#!/usr/bin/env python3
"""Validate plan traceability and local links; never claims trading correctness."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import hashlib
import importlib.util
import json
import re
import sys

ROOT=Path(__file__).resolve().parents[1]
REPO=ROOT.parent
errors=[]

def check(condition,message):
    if not condition: errors.append(message)

def read(name):
    return json.loads((ROOT/name).read_text())

def unique(rows,key,context):
    values=[r[key] for r in rows]
    check(len(values)==len(set(values)),f'{context}: duplicate {key}')
    return set(values)

def anchors(path):
    text=path.read_text()
    ids=set(re.findall(r'<a\s+(?:id|name)=["\']([^"\']+)["\']',text))
    seen={}
    for title in re.findall(r'^#{1,6}\s+(.+?)(?:\s+#+)?$',text,re.M):
        title=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',title)
        slug=re.sub(r'[^\w\- ]','',title.lower()).replace(' ','-')
        count=seen.get(slug,0);seen[slug]=count+1
        ids.add(slug if count==0 else f'{slug}-{count}')
    return ids

try:
    stages=read('registers/stage-plans.json')['stages']
    requirements=read('registers/workflow-requirements.json')['requirements']
    checks=read('registers/stage-checks.json')['checks']
    answers=read('registers/answer-inventory.json')['answers']
    decisions=read('registers/decisions.json')['decisions']
    mapping=read('registers/policy-map.json')['parameters']
    dids=unique(decisions,'id','decisions')
    check(dids=={f'D{i:02}' for i in range(1,41)},'Expected D01–D40')
    tests=set(re.findall(r'^\| (T\d{2}) \|',(ROOT/'07-accuracy-and-validation.md').read_text(),re.M))
    packages=set(re.findall(r'^\| (WP\d{2}) ',(ROOT/'09-delivery-roadmap.md').read_text(),re.M))
    sources=set(re.findall(r'^\| (DS\d{2}) ',(ROOT/'01-data-sources.md').read_text(),re.M))
    check(tests=={f'T{i:02}' for i in range(1,41)},'Expected T01–T40 scenario definitions')
    check(packages=={f'WP{i:02}' for i in range(1,16)},'Expected WP01–WP15 package definitions')
    check(sources=={f'DS{i:02}' for i in range(1,15)},'Expected DS01–DS14 data definitions')
    check(unique(stages,'stage','stages')==set(range(15)),'Expected stages S0–S14')
    expected_questions={};expected_checks={}
    for n in range(15):
        p=REPO/f'workflow/build/stages/stage-{n:02}.md';text=p.read_text()
        for key,title in re.findall(r'^\*\*(W\d+\.\d+)\. (.*?)\*\*',text,re.M):
            expected_questions[key]=title
        card=text.split('### Stage card',1)[1].split('### Conflicts',1)[0]
        for i,b in enumerate(re.findall(r'^- (.+)$',card,re.M),1):expected_checks[f'S{n:02}-C{i:02}']=b
    check(unique(requirements,'id','requirements')==set(expected_questions),'Workflow question coverage mismatch')
    check(unique(checks,'id','stage checks')==set(expected_checks),'Stage-card check coverage mismatch')
    for row in requirements:
        check(row['question']==expected_questions.get(row['id']),f'{row["id"]}: source question changed')
        check(row['source_status'] in {'Answered','Partial','Conflict','Open','Reference'},f'{row["id"]}: unknown status')
        for key in ['already_answered','implementation_and_unanswered','source','plan']:
            check(bool(row.get(key)),f'{row["id"]}: empty {key}')
        check(row['implementation_status']=='PLANNED_NOT_BUILT',f'{row["id"]}: unsupported build claim')
    for row in checks:
        check(row['source_check']==expected_checks.get(row['id']),f'{row["id"]}: source check changed')
        check(len(row.get('implementation',''))>40,f'{row["id"]}: insufficient implementation content')
    for row in stages+requirements:
        ident=row.get('id',f'S{row.get("stage")}')
        for field,known in [('decision_ids',dids),('acceptance_ids',tests),('work_packages',packages),('data_ids',sources)]:
            if field in row:
                check(bool(row[field]),f'{ident}: empty {field}')
                check(set(row[field])<=known,f'{ident}: unknown {field} {set(row[field])-known}')
    for row in decisions:
        for field in ['question','proposed_answer','owner_role','blocks','closure_evidence']:
            check(bool(row.get(field)),f'{row["id"]}: empty {field}')
        if row['status']=='DECIDED':
            for field in ['selected_answer','decision_maker','decided_at','evidence_refs','affected_versions','revisit_trigger']:
                check(bool(row.get(field)),f'{row["id"]}: decided without {field}')
        else:check(row['status']=='OPEN',f'{row["id"]}: unsupported decision status')
    answer_ids=unique(answers,'id','answer inventory')
    expected_answer_ids={f'Q{i:03}' for i in range(1,1007)}
    check(answer_ids==expected_answer_ids,'Expected Q001–Q1006 answer inventory')
    upstream=json.loads((REPO/'answers/policy-parameters.json').read_text())
    check(unique(mapping,'parameter_id','policy map')=={p['id'] for p in upstream['parameters']},'Policy parameter coverage mismatch')
    for row in mapping:
        p=next(x for x in upstream['parameters'] if x['id']==row['parameter_id'])
        check(row['current_value']==p['value'] and row['requirement']==p['requirement'] and row['unit']==p['unit'],f'Policy drift: {p["id"]}')
        check(row['decision_id'] in dids,f'Unknown decision for {p["id"]}')
        check(set(row['questions'])<=answer_ids,f'Unknown answer reference for {p["id"]}')
    for row in read('registers/source-manifest.json')['sources']:
        p=REPO/row['path']
        check(p.is_file(),f'Missing source {row["path"]}')
        if p.is_file():check(hashlib.sha256(p.read_bytes()).hexdigest()==row['sha256'],f'Source drift: {row["path"]}')
    delayed_root=ROOT/'delayed-ep'
    delayed=read('delayed-ep/question-map.json')['questions']
    delayed_ids=unique(delayed,'id','delayed questions')
    check(delayed_ids=={f'DEP-Q{i:02}' for i in range(1,61)},'Expected DEP-Q01–DEP-Q60')
    delayed_headings={}
    for p in delayed_root.glob('*.md'):
        for ident,title in re.findall(r'^## (DEP-Q\d{2}) — (.+)$',p.read_text(),re.M):
            check(ident not in delayed_headings,f'Duplicate delayed question heading: {ident}')
            delayed_headings[ident]=(title,p)
    check(set(delayed_headings)==delayed_ids,'Delayed question heading/registry coverage mismatch')
    delayed_tests=set(re.findall(r'^\| (DT\d{2}) \|',(delayed_root/'05-validation-and-delivery.md').read_text(),re.M))
    delayed_decisions=set(re.findall(r'^\| (DP\d{2}) \|',(delayed_root/'06-evidence-and-decisions.md').read_text(),re.M))
    check(delayed_tests=={f'DT{i:02}' for i in range(1,33)},'Expected DT01–DT32 planned scenarios')
    check(delayed_decisions=={f'DP{i:02}' for i in range(1,13)},'Expected DP01–DP12 open decisions')
    for row in delayed:
        for field in ['already_answered','still_needed','answer','source_question_ids','decision_ids','acceptance_ids']:
            check(bool(row.get(field)),f'{row["id"]}: empty {field}')
        check(row['status']=='PLANNED_NOT_BUILT',f'{row["id"]}: unsupported implementation claim')
        check(set(row['source_question_ids'])<=set(expected_questions),f'{row["id"]}: unknown W reference')
        check(set(row['decision_ids'])<=delayed_decisions,f'{row["id"]}: unknown DP reference')
        check(set(row['acceptance_ids'])<=delayed_tests,f'{row["id"]}: unknown DT reference')
        title,p=delayed_headings.get(row['id'],('',delayed_root/'missing'))
        check(title==row['question'],f'{row["id"]}: stale question title')
        parts=urlsplit(row['answer']);target=(delayed_root/parts.path).resolve()
        check(target==p.resolve(),f'{row["id"]}: answer file mismatch')
        check(target.is_file() and parts.fragment in anchors(target),f'{row["id"]}: missing answer anchor')
    check({x for row in delayed for x in row['acceptance_ids']}==delayed_tests,'Some delayed scenarios have no question traceability')
    integration=(delayed_root/'07-workflow-integration.md').read_text()
    check(set(re.findall(r'^\| S(\d+) \|',integration,re.M))=={str(i) for i in range(15)},'Delayed extension must map all fifteen stages')
    mapped_parameters=set(re.findall(r'^\| ([a-z][A-Za-z_]+) \|',integration,re.M))
    check(mapped_parameters=={p['id'] for p in upstream['parameters']},'Delayed extension policy mapping must cover all 29 fields')
    profile=read('delayed-ep/research-profile.json')
    check(profile['profile_id']=='DEP-DR-BASE-1' and profile['catalogue_variant']=='V09','Unexpected delayed profile identity')
    check(profile['status']=='PROPOSED_RESEARCH_HYPOTHESIS','Delayed profile must remain a research proposal')
    check(profile['execution_enabled'] is False and profile['account_policy'] is None,'Documentation must not enable an account')
    check(profile['portfolio_replay_requires_separate_account_assumptions'] is True,'Portfolio assumptions must be explicit')
    check(profile['event']['discovery_requires_initial_gap'] is False,'Delayed discovery must retain no-gap events')
    check(profile['confirmation']['fill_at_already_observed_signal_close_allowed'] is False,'No same-close look-ahead')
    check(profile['stop']['fixed_percentage_substitution_allowed'] is False,'Structural stop cannot be silently substituted')
    check(profile['stop']['loosening_allowed'] is False,'Stop loosening is outside this profile')
    for branch in ['partial_profit_taking_enabled','automatic_cost_stop_enabled','pyramiding_enabled','reentry_enabled']:
        check(profile['management'][branch] is False,f'Unspecified baseline branch enabled: {branch}')
    source_profile=read('delayed-ep/source-informed-profile.json')
    check(source_profile['status']=='PARTIALLY_SPECIFIED_RESEARCH_DRAFT','Source-informed profile must disclose specification gaps')
    check(source_profile['execution_enabled'] is False and source_profile['account_policy'] is None,'Source notes must not enable an account')
    check(source_profile['can_compile_as_executable_policy'] is False,'Incomplete source profile cannot compile for execution')
    check(source_profile['selection']['initial_quiet_response_required'] is False,'New sources do not require a quiet initial reaction')
    check(source_profile['scope_proposal']['overnight_cash_short_execution'] is False,'Short execution route remains unqualified')
    check(bool(source_profile['unresolved_reasons']),'Source draft must retain unresolved requirements')
    source_scenarios=set(re.findall(r'^\| (ST\d{2}) \|',(delayed_root/'10-indian-market-adaptation.md').read_text(),re.M))
    check(source_scenarios=={f'ST{i:02}' for i in range(1,13)},'Expected ST01–ST12 source/India scenarios')
    hm=read('delayed-ep/sources/hindi-delayed-ep-manifest.json')
    hindi_raw=(delayed_root/'sources'/hm['raw_file']).read_bytes()
    hindi_text=hindi_raw.decode('utf-8')
    check(hashlib.sha256(hindi_raw).hexdigest()==hm['sha256'],'Hindi raw source hash mismatch')
    check(len(hindi_raw)==hm['byte_length'] and len(hindi_text)==hm['character_length'],'Hindi source length mismatch')
    paragraphs=hm['paragraphs'];pids=unique(paragraphs,'id','Hindi source paragraphs')
    check(len(paragraphs)==43 and ''.join(p['text'] for p in paragraphs)==hindi_text,'Hindi source paragraphs must preserve the full supplied text')
    cursor=0
    for p in paragraphs:
        check(p['start_char']==cursor and p['text']==hindi_text[p['start_char']:p['end_char']],f'{p["id"]}: source offset mismatch')
        cursor=p['end_char']
    claims=read('delayed-ep/hindi-transcript-claims.json')['claims']
    hids=unique(claims,'id','Hindi claims')
    check(hids=={f'HT{i:02}' for i in range(1,31)},'Expected HT01–HT30 source claims')
    review_anchors=anchors(delayed_root/'08-hindi-transcript-review.md')
    for c in claims:
        check(c['source_paragraph'] in pids,f'{c["id"]}: unknown source paragraph')
        check(c['exact_excerpt']==hindi_text[c['source_start_char']:c['source_end_char']],f'{c["id"]}: exact evidence span mismatch')
        check(set(c['affected_questions'])<=delayed_ids,f'{c["id"]}: unknown affected question')
        check(c['id'].lower() in review_anchors,f'{c["id"]}: missing human-readable review')
    sb_root=delayed_root/'sources/stockbee'
    sb=read('delayed-ep/sources/stockbee/manifest.json')
    check(unique(sb['posts'],'id','Stockbee posts')=={f'SB{i:02}' for i in range(1,5)},'Expected four requested Stockbee posts')
    video_ids=unique(sb['videos'],'id','Stockbee videos')
    check(video_ids=={'Rm9f2E-mygM','uW95Cj44cLk','uc32wHAQQtM'},'Expected three actual embedded videos')
    check({v for p in sb['posts'] for v in p['videos']}==video_ids,'Post/video provenance mismatch')
    for p in sb['posts']:
        check(p['status']=='POST_RETRIEVED',f'{p["id"]}: source access failure must be disclosed')
        for im in p['images']:
            for key,hash_key in [('file','sha256'),('high_resolution_file','high_resolution_sha256')]:
                if key in im:
                    blob=(sb_root/p['id']/im[key]).read_bytes()
                    check(hashlib.sha256(blob).hexdigest()==im[hash_key],f'{p["id"]}: image evidence hash mismatch')
    for v in sb['videos']:
        caption_path=sb_root/v['id']/'captions.json'
        check(v['status']=='CAPTIONS_RETRIEVED',f'{v["id"]}: captions not retrieved')
        check(hashlib.sha256(caption_path.read_bytes()).hexdigest()==v['captions_sha256'],f'{v["id"]}: caption source hash mismatch')
        captions=json.loads(caption_path.read_text());segments=captions['segments']
        check(len(segments)==v['segment_count'] and bool(segments),f'{v["id"]}: caption count mismatch')
        check(all(s['text'] and s['start']>=0 and s['duration']>0 for s in segments),f'{v["id"]}: invalid caption data')
        check([s['start'] for s in segments]==sorted(s['start'] for s in segments),f'{v["id"]}: nonchronological captions')
        check(captions['generated']==v['generated'] and captions['language']==v['language'],f'{v["id"]}: caption metadata mismatch')
    for q in delayed:
        check(set(q['hindi_claim_ids'])<=hids,f'{q["id"]}: unknown Hindi claim')
        check(set(q['stockbee_source_ids'])<={f'SB{i:02}' for i in range(1,5)},f'{q["id"]}: unknown Stockbee source')
        check(bool(q['latest_source_assessment']) and bool(q['source_update_refs']),f'{q["id"]}: missing source update')
        for ref in q['source_update_refs']:
            parts=urlsplit(ref);target=delayed_root/parts.path
            check(target.is_file() and (not parts.fragment or parts.fragment in anchors(target)),f'{q["id"]}: missing source-update target {ref}')
    additional_root=delayed_root/'sources/additional-videos'
    additional=read('delayed-ep/sources/additional-videos/manifest.json')['videos']
    additional_ids=unique(additional,'source_id','additional videos')
    check({'TM01','TM02','TM03','TM04','TM05','TM06','TM07','TM08'}<=additional_ids,'Missing requested additional lesson')
    registry=read('delayed-ep/sources/additional-videos/manifest.json')
    check({v['video_id'] for v in additional}==set(registry['requested_video_ids']),'Requested/additional video coverage mismatch')
    all_observations=[];all_cases=set();additional_track_counts={}
    research_dimensions={r['id'] for r in read('delayed-ep/research-system/dimensions.json')['dimensions']}
    for video in additional:
        source_id=video['source_id'];directory=additional_root/video['directory']
        meta_path=directory/'video.json';meta=json.loads(meta_path.read_text())
        check(hashlib.sha256(meta_path.read_bytes()).hexdigest()==video['metadata_sha256'],f'{source_id}: metadata hash mismatch')
        check(meta['status']=='CAPTIONS_RETRIEVED' and meta['id']==video['video_id'],f'{source_id}: retrieval/identity mismatch')
        check(meta.get('playability')=='OK' and meta.get('metadata_source')=='public_watch_page_ytInitialPlayerResponse',f'{source_id}: public metadata not verified')
        check(meta['duration_seconds']==video['duration_seconds'] and meta['duration_seconds']>0,f'{source_id}: duration mismatch')
        if video['same_channel_as_existing_MC_DD']:
            for source_meta in ['videos/ep-masterclass/meta.json','videos/ep-unfiltered-deep-dive/meta.json']:
                prior=json.loads((REPO/source_meta).read_text())
                check(meta['channel_url']==prior['channel_url'],f'{source_id}: source-lineage mismatch')
        parts=urlsplit(video['notes']);notes_path=(additional_root/parts.path).resolve()
        check(notes_path.is_file(),f'{source_id}: missing source notes')
        case_prefix=video['scenario_prefix']
        cases=set(re.findall(r'^\| ('+re.escape(case_prefix)+r'\d{2}) \|',notes_path.read_text(),re.M))
        expected_cases={f'{case_prefix}{i:02}' for i in range(1,video['scenario_count']+1)}
        check(cases==expected_cases,f'{source_id}: scenario coverage mismatch')
        check(not(all_cases & cases),f'{source_id}: duplicate scenario IDs across sources');all_cases.update(cases)
        tracks=video['caption_tracks'];languages=unique(tracks,'language',f'{source_id} tracks')
        track_files=unique(tracks,'file',f'{source_id} track files');captions_by_file={}
        primary_file=video.get('primary_caption_file','captions.json')
        check(primary_file in track_files,f'{source_id}: primary source track missing')
        for track in tracks:
            language=track['language'];path=directory/track['file']
            captions=json.loads(path.read_text());segments=captions['segments'];captions_by_file[track['file']]=captions
            check(hashlib.sha256(path.read_bytes()).hexdigest()==track['sha256'],f'{source_id} {language}: caption hash mismatch')
            check(captions['video_id']==video['video_id'] and captions['language']==language,f'{source_id} {language}: identity/language mismatch')
            check(len(segments)==track['segment_count'] and bool(segments),f'{source_id} {language}: caption coverage mismatch')
            check(captions['generated']==track['generated'],f'{source_id} {language}: provider track flag mismatch')
            check(all(x['text'] and x['start']>=0 and x['duration']>0 for x in segments),f'{source_id} {language}: invalid segment')
            check([x['start'] for x in segments]==sorted(x['start'] for x in segments),f'{source_id} {language}: captions out of order')
            cue_end=max(x['start']+x['duration'] for x in segments)
            check(all(x['start']<video['duration_seconds'] for x in segments),f'{source_id} {language}: cue starts beyond duration')
            check(abs(cue_end-track['raw_last_cue_end_seconds'])<0.000001,f'{source_id} {language}: cue-end mismatch')
            check(abs((cue_end-video['duration_seconds'])-track['end_minus_metadata_seconds'])<0.000001,f'{source_id} {language}: timing difference not recorded')
            check(track['timing_disposition']=='RAW_TIMING_PRESERVED_DIFFERENCE_DISCLOSED',f'{source_id} {language}: raw timing not preserved')
            check((directory/track['text_file']).is_file(),f'{source_id} {language}: readable transcript missing')
            additional_track_counts[language]=additional_track_counts.get(language,0)+len(segments)
        for language,reason in video.get('unavailable_languages',{}).items():
            check(language not in languages and bool(reason),f'{source_id}: unavailable-track status contradicts archive')
        primary=captions_by_file[primary_file]
        check(primary['language']==meta['language'] and primary['generated']==meta['generated'],f'{source_id}: primary caption metadata mismatch')
        check(video.get('primary_caption_language',primary['language'])==primary['language'],f'{source_id}: primary language mismatch')
        for attempt in video.get('retrieval_attempts',[]):
            attempt_path=directory/attempt['file'];attempt_data=json.loads(attempt_path.read_text())
            check(hashlib.sha256(attempt_path.read_bytes()).hexdigest()==attempt['sha256'],f'{source_id}: retrieval-attempt hash mismatch')
            check(attempt_data['video_id']==video['video_id'],f'{source_id}: retrieval-attempt identity mismatch')
            check(all(attempt_data[key]==attempt[key] for key in ['requested_language','source_language','status']),f'{source_id}: retrieval-attempt metadata mismatch')
            check(attempt['source_language'] in languages,f'{source_id}: unknown translation source language')
            check(attempt['status']!='FAILED' or bool(attempt_data.get('error')),f'{source_id}: failed retrieval lacks reason')
        observation_path=directory/video['observation_file']
        observation_record=json.loads(observation_path.read_text())
        observations=observation_record['observations']
        if 'observations_sha256' in video:
            check(hashlib.sha256(observation_path.read_bytes()).hexdigest()==video['observations_sha256'],f'{source_id}: observation hash mismatch')
        for auxiliary in video.get('auxiliary_evidence',[]):
            check(hashlib.sha256((directory/auxiliary['file']).read_bytes()).hexdigest()==auxiliary['sha256'],f'{source_id}: auxiliary evidence hash mismatch')
        oids=unique(observations,'id',f'{source_id} observations')
        check(oids=={f'{video["observation_id_prefix"]}{i:02}' for i in range(1,video['observation_count']+1)},f'{source_id}: observation coverage mismatch')
        for observation in observations:
            ident=observation['id'];start=observation['evidence_start_seconds'];end=observation['evidence_end_seconds']
            check(observation['caption_file'] in track_files,f'{ident}: unknown evidence caption file')
            evidence_segments=captions_by_file[observation['caption_file']]['segments']
            matching=[i for i,x in enumerate(evidence_segments) if x['start']<end and x['start']+x['duration']>start]
            check(observation['source_id']==source_id,f'{ident}: source mismatch')
            check(0<=start<end<=video['duration_seconds'] and bool(matching),f'{ident}: invalid evidence window')
            check(bool(matching) and (matching[0],matching[-1])==(observation['first_caption_index'],observation['last_caption_index']),f'{ident}: caption locator mismatch')
            check(set(observation['affected_questions'])<=delayed_ids,f'{ident}: unknown question')
            check(set(observation['decision_ids'])<=delayed_decisions,f'{ident}: unknown decision')
            check(set(observation['acceptance_ids'])<=cases,f'{ident}: unknown case')
            check(set(observation.get('research_dimension_ids',[]))<=research_dimensions,f'{ident}: unknown research dimension')
            parts=urlsplit(observation['notes']);target=(directory/parts.path).resolve()
            check(target==notes_path and parts.fragment in anchors(target),f'{ident}: missing note anchor')
        check({case for o in observations for case in o['acceptance_ids']}==cases,f'{source_id}: scenarios lack observation traceability')
        if 'research_hypothesis_count' in video:
            proposals=observation_record.get('research_hypotheses',[])
            check(unique(proposals,'id',f'{source_id} source proposals')=={f'{case_prefix}-H{i:02}' for i in range(1,video['research_hypothesis_count']+1)},f'{source_id}: proposal coverage mismatch')
            for proposal in proposals:
                check(proposal['source_id']==source_id and set(proposal['observation_ids'])<=oids,f'{source_id}: proposal evidence mismatch')
                check(set(proposal['research_dimension_ids'])<=research_dimensions,f'{source_id}: proposal dimension mismatch')
                check(proposal['status']=='PROPOSED_UNTESTED' and proposal['observed_result'] is None,f'{source_id}: unsupported source-proposal result')
                check(proposal['baseline_change_authorized_by_source_alone'] is False and bool(proposal['data_gate']),f'{source_id}: source proposal bypasses baseline/data qualification')
        check(video['independent_performance_evidence'] is False,f'{source_id}: teaching is not independently verified performance')
        check(source_profile['additional_source_scopes'].get(source_id)==video['profile_scope_guard'],f'{source_id}: profile scope mismatch')
        all_observations.extend(observations)
    additional_oids=unique(all_observations,'id','all additional observations')
    for q in delayed:
        check(set(q['additional_video_observation_ids'])<=additional_oids,f'{q["id"]}: unknown additional-video observation')
        check(set(q['additional_video_source_ids'])<=additional_ids,f'{q["id"]}: unknown additional-video source')
    spec=importlib.util.spec_from_file_location('ep_plan_builder',ROOT/'tools/build_plan.py')
    builder=importlib.util.module_from_spec(spec);spec.loader.exec_module(builder)
    for p,content in builder.collect().items():
        check(p.is_file() and p.read_text()==content,f'Generated file stale: {p.relative_to(ROOT)}')
    link_count=0;cache={}
    for p in sorted(ROOT.rglob('*.md')):
        body=re.sub(r'```.*?```','',p.read_text(),flags=re.S)
        for dest in re.findall(r'\[[^\]\n]+\]\(([^\s]+)\)',body):
            parts=urlsplit(dest.strip('<>'))
            if parts.scheme or parts.netloc:continue
            target=(p.parent/unquote(parts.path)).resolve() if parts.path else p
            link_count+=1
            check(target.exists(),f'{p.relative_to(ROOT)}: missing link {dest}')
            if target.is_file() and parts.fragment and target.suffix=='.md':
                if target not in cache:cache[target]=anchors(target)
                check(unquote(parts.fragment) in cache[target],f'{p.relative_to(ROOT)}: missing anchor {dest}')
    if errors:
        print('\n'.join('ERROR: '+e for e in errors));sys.exit(1)
    print(f'OK: {len(stages)} stages; {len(requirements)} questions; {len(checks)} checks; {len(answers)} answer IDs; {len(mapping)} policy fields; {len(decisions)} decisions; {len(tests)} scenarios; {link_count} local links')
    print(f'OK: delayed extension: {len(delayed)} questions; {len(delayed_tests)} planned scenarios; {len(delayed_decisions)} open decisions; 15 stage mappings; 29 policy mappings; execution disabled')
    print(f'OK: source update: {len(claims)} Hindi claims; {len(paragraphs)} source paragraphs; {len(sb["posts"])} posts; {len(video_ids)} captioned videos; {len(source_scenarios)} India/source scenarios; draft incomplete and disabled')
    print(f'OK: additional lessons: {len(additional)} videos; {additional_track_counts} caption segments; {len(all_observations)} timed observations; {len(all_cases)} planned cases; source scopes preserved')
    print('OK: generated artifacts current; source hashes match; no trading-system validation claimed')
except (KeyError,ValueError,OSError,TypeError) as e:
    print(f'ERROR: {e}');sys.exit(1)
