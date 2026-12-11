---
name: kb-setup
description: Turn the empty knowledge base template into a real one, choosing its topic, purpose, language and folders. Use when the user runs /kb-setup, asks to create or start the knowledge base, or wants to change its language, or when setupDone is false in _config.json.
---

# /kb-setup

Talk to the user in the language they write in.

## If `setupDone` is already `true`
Do not start again. Ask what to change. If it is automatic fact-checking: change `autoFactCheck` in `_config.json`, nothing else. If it is the language: translate the files in step 3, list the existing pages, and ask whether to translate them too or only write new ones in the new language. Never translate pages without an explicit yes.

## Steps
1. **Ask** (skip what the user already said):
   - **Topic and name:** what it is about.
   - **Purpose:** study, work reference, writing, a project…
   - **Language of the pages:** English by default, any other if they want. Always ask this one.
   - **Automatic fact-checking:** should a second agent compare every proposal with the original files before the user sees it? Always ask this one too, and explain it in one line. **Yes** suits important or long material, but makes each ingest slower and costlier. **No** suits simple projects; they can still run `/kb-check` whenever they want. Save the answer in `autoFactCheck` (`true` or `false`).
2. **Propose the structure** and wait for a yes:
   - The folders. Start from `concepts`, `cases`, `guides`, `references`; drop, add or rename for this topic. Keep it to 2 to 6, each with a unique capital prefix and a `type`.
   - 3 to 6 area codes with their meaning, such as `NUT` nutrition.
3. **Apply:**
   - `_config.json`: fill in every field, with `folders` as agreed. Translate each folder `title` and every `labels` value into the chosen language. Set `setupDone` to `true`.
   - `_schema.md`: replace `<NAME>`, `<TOPIC>`, `<PURPOSE>` and `<LANGUAGE>`; update the folders, prefixes, types and areas (sections 2, 3 and 4).
   - `_templates/page.md`: use a `type` and an ID prefix from the agreed folders.
   - `README.md`: replace the template's text with a short one for this knowledge base, in its language: what it is about, what it is for, the folders, how to add material, how to ask and how to check pages with `/kb-check`. Keep one line linking to https://github.com/idaik-stuff/kb-template.
   - Create the agreed folders with a `.gitkeep`, and remove unused ones only if they are empty.
   - Language other than English: translate the text of `_schema.md`, `_templates/page.md` and `CLAUDE.md`. Keep in English what schema section 5 lists, plus commands, skill names, file names and JSON keys. The skills stay in English. In languages with grammatical gender, do not assume the user's: use neutral wording or the second person.
4. **Check:** run `node _tools/kb.js .`; it must report no warnings.
5. **Git:** if there is no `.git`, run `git init`. If there is a remote, check that it is the user's own private repository and not the public template; if it is not, or you cannot tell, warn them and offer to remove it before anything is pushed. Offer the first commit, and make it only with a yes.
6. **Finish:** tell the user to drop files in `_inbox/` and type `/kb-ingest`.
