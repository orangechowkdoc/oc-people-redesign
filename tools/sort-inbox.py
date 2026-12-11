#!/usr/bin/env python3
"""Sort GPT's uploaded zips into the repo. Claude runs this at the start of every session.

  python3 -I tools/sort-inbox.py          # look only: prints what would happen
  python3 -I tools/sort-inbox.py --go     # do it

- finds every .zip in the repo (except inbox/done/)
- skips __MACOSX, .DS_Store and one wrapper folder if the zip has one
- new files land at their path; an existing *option* file is never overwritten:
  the new version lands beside it as <name>.gpt-new.html and is reported
- README.md, FOR_GPT.md, index.html, tools/ and .git are never overwritten from a zip;
  GPT's versions are kept in inbox/done/<zip-name>/ for Claude to merge by hand
- the zip itself is moved to inbox/done/ (archived, never deleted)
Nothing is committed: Claude reviews the result, updates index.html and DESIGN_SYSTEM.md, then commits.
"""
import sys, zipfile, shutil, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
DONE = ROOT / 'inbox' / 'done'
GO = '--go' in sys.argv
PROTECTED = {'README.md', 'FOR_GPT.md', 'index.html'}
KNOWN_TOP = re.compile(r'^(\d+\.\d+[a-z]?-.+|system|docs|dust|DESIGN_SYSTEM\.md|GPT_NOTES\.md|.+\.md)$')
OPTION = re.compile(r'^[a-z]-.+\.html$')

def members(z):
    names = [n for n in z.namelist() if not n.endswith('/')
             and '__MACOSX' not in n and not n.split('/')[-1].startswith('.')]
    tops = {n.split('/')[0] for n in names}
    # one wrapper folder (e.g. "gpt-0.2-landing/…" or "oc-people-redesign/…"): strip it
    if len(tops) == 1 and all('/' in n for n in names) and not KNOWN_TOP.match(next(iter(tops))):
        cut = len(next(iter(tops))) + 1
        return [(n, n[cut:]) for n in names]
    return [(n, n) for n in names]

zips = [p for p in ROOT.rglob('*.zip') if DONE not in p.parents and '.git' not in p.parts]
if not zips:
    print('inbox empty: no zips to sort.'); sys.exit(0)

for zp in sorted(zips):
    print(f'\n== {zp.relative_to(ROOT)}')
    keep = DONE / zp.stem
    with zipfile.ZipFile(zp) as z:
        for src, rel in members(z):
            if not rel or '..' in pathlib.PurePosixPath(rel).parts:
                print(f'  skip (unsafe path): {src}'); continue
            dest = ROOT / rel
            data = z.read(src)
            top = rel.split('/')[0]
            if rel in PROTECTED or top in ('tools', '.git', 'inbox'):
                target = keep / rel; note = 'kept for review (protected)'
            elif rel == 'GPT_NOTES.md' or rel.endswith('/GPT_NOTES.md'):
                target = keep / rel; note = 'notes'
            elif dest.exists() and dest.read_bytes() == data:
                print(f'  same: {rel}'); continue
            elif dest.exists() and OPTION.match(dest.name):
                target = dest.with_name(dest.stem + '.gpt-new' + dest.suffix); note = 'EXISTS, new version beside it'
            elif dest.exists():
                target = dest; note = 'changed (check the diff)'
            else:
                target = dest; note = 'new'
            print(f'  {note}: {target.relative_to(ROOT)}')
            if GO:
                target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(data)
    if GO:
        DONE.mkdir(parents=True, exist_ok=True)
        shutil.move(str(zp), str(DONE / zp.name))
        print(f'  zip archived to inbox/done/{zp.name}')

if not GO:
    print('\nlook only. run again with --go to sort.')
