# Knowledge base

**First check:** if `setupDone` is `false` in `_config.json`, this is still the empty template. Offer to run `/kb-setup` before anything else.

- `_schema.md` is the contract. Read it before writing or moving any page.
- Talk to the user in the language they write in. Write the pages in the `language` of `_config.json`.
- **Answering questions:** start from `_index.md`, open the pages that fit, and name the pages used. If the knowledge base does not cover it, say so; anything from general knowledge must be labelled as such.
- **Writing:** propose the text in chat and wait for an explicit yes. A final-looking text is not a yes.
- **After changing pages:** run `node _tools/kb.js .` and report new warnings. Never edit `_index.md`, `_warnings.md` or `_hubs/` by hand.
- Commit only with the user's OK.

## User preferences
Add here what the user asks to be remembered, so it travels with the folder.
