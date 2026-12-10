# Knowledge base template

An empty knowledge base for any topic, written and looked after with Claude Code and read in Obsidian.

## Needs
Git, Node.js and Claude Code. Obsidian is optional.

## Start
1. On GitHub, press **Use this template** and create your own repository. **Make it private:** it will hold your notes. Then clone it. (Or download the ZIP and skip GitHub.)
2. Open it in Claude Code.
3. Type `/kb-setup`. It asks for the topic, the purpose and **the language**, and prepares everything.
4. Open the same folder in Obsidian as a vault.

## Daily use
- **Add material:** drop files in `_inbox/` and type `/kb-ingest`.
- **Ask:** ask Claude in plain words.
- **Edit by hand:** change the pages in Obsidian, then run `node _tools/kb.js .` to refresh the index.
