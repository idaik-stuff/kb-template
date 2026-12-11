# <NAME>: schema

> Knowledge base about <TOPIC>, used for <PURPOSE>.
> One idea per page, joined by [[wikilinks]]. **This folder is the source of truth.**
> Language of the pages: <LANGUAGE>.

## 1. Golden rules
1. **The pages are the user's text.** Existing text is never rewritten without the user's OK.
2. **Propose before writing.** Nothing is written to a page until the user says yes.
3. **Only the given files are sources.** Never fill a gap from general knowledge without saying so and marking it.
4. **Never drop an idea.** Reorganising a page keeps every fact, figure and nuance it had.
5. **One fact, one place.** Other pages link to it instead of repeating it.
6. **The user settles contradictions.** Show both versions and where each comes from.
7. **Simple language.** Every acronym is expanded the first time it appears on a page.
8. **Files and folders starting with `_` are not knowledge** (rules, input, generated files).
9. **Git is the safety net.** Commit after each ingest, with the user's OK.

## 2. Folders
- `concepts/`: what something is and how it works.
- `cases/`: real examples, what happened, decisions and results.
- `guides/`: how to do something, step by step.
- `references/`: people, organisations, tools, books and other sources.
- `_inbox/`: new material in any format. Once processed it moves to `_inbox/_done/YYYY-MM-DD/`.
- `_archive/`: pages taken out. Pages are archived, never deleted.
- `_templates/`: the model for a new page.
- `_tools/`: the script that generates the files below.
- `_index.md`, `_warnings.md`, `_hubs/`: generated. Never edited by hand.
- `_config.json`: name, topic, language, automatic fact-checking and the list of folders. It must match this section and section 3.
- `_manifest.json`: every ID ever given and where it came from.
- `_log.md`: one line per ingest.

Subfolders are allowed. A new top-level folder needs the user's OK.

## 3. IDs and file names
File name: `<ID>-<short-title>.md`, in lower case after the ID, at most 6 words.
An ID never changes and is never reused, even if its page is archived.

- `C-<AREA>-##`: concept
- `K-<AREA>-##`: case
- `G-<AREA>-##`: guide
- `R-<AREA>-##`: reference

`<AREA>` is a short code in capitals for a part of the topic. The user approves each new area:
- (none yet)

## 4. Page format
```markdown
---
id: C-AREA-01
title: "Page title"
type: concept
hub: "[[hub-area]]"
sources:
  - "file it came from"
---

# [C-AREA-01] Page title

The text.

**See:** [[C-AREA-02-other-page]]
```
- **`type`**: `concept`, `case`, `guide` or `reference`, according to the folder.
- **`hub`**: the group the page belongs to. A new hub needs no file: it is generated.
- **`sources`**: every file the page takes facts from, one per line. File name only, without the folder, because the file moves to `_done/`.
- **`See`**: at most 5 links, most important first. Leave the line out if there are none.
- **Markers:** `[EST]` estimated, `[VERIFY]` to be checked, `[ADDED]` not in the sources.

## 5. Language
The text of the pages is written in <LANGUAGE>, whatever the language of the source.
These always stay in English, because the tools read them: files and folders starting with `_`, frontmatter keys, the `hub-` prefix, `**See:**` and the markers. Page folders and `type` values are as set in `_config.json`.

## 6. Adding material (`/kb-ingest`)
1. Read everything in `_inbox/`.
2. Classify each piece: **ADD TO** a page (preferred), **NEW** page, **DUPLICATE** or **CONFLICT**.
3. If `autoFactCheck` is `true` in `_config.json`, the `kb-fact-checker` agent compares the draft with the source files: nothing invented, changed or lost. `/kb-check` does the same at any time.
4. Show the plan and wait for the user's OK.
5. Write what was approved, record new IDs in `_manifest.json` and move the file to `_done/`.
6. Run `node _tools/kb.js .` and fix new warnings.
7. Add a line to `_log.md` and commit, with the user's OK.
