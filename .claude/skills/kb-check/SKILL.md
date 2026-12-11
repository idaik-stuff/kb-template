---
name: kb-check
description: Check pages or drafts against their original source files with the kb-fact-checker agent. Use when the user runs /kb-check, with or without page IDs, or asks to check, verify or review pages, a draft or the last ingest against the sources.
---

# /kb-check

Runs the adversarial check by hand. It works whatever `autoFactCheck` says in `_config.json`. Talk to the user in the language they write in.

## Steps
1. **What to check:**
   - The user named pages, or said "all": those pages.
   - Nothing named, and there is a proposal in this chat waiting for an OK: that draft.
   - Otherwise: the pages of the last entry in `_log.md`. Say which ones.
2. **Find the sources:** the files in each page's `sources`, looking in `_inbox/` and `_inbox/_done/`. A missing file: say which page cannot be fully checked.
3. **Launch the `kb-fact-checker` agent** with the text (or the page paths), the paths of the source files, and a bare list of what was left out as DUPLICATE or CONFLICT, if known. Do not give it your opinion. With many pages, go in batches of about 10. For a written page, a source often feeds other pages too: tell the agent to report OMITTED only if no page has that fact.
4. **Report:** page by page, what is fine, what is not and what could not be checked. Show the source's words next to the text.
5. **Fix only with an explicit yes**, changing as little as possible. Then run `node _tools/kb.js .` and add a line to `_log.md`. For a draft, show the corrected draft and go on with `/kb-ingest`.
