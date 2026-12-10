# Knowledge base template

**Drop your notes in a folder. Claude turns them into a wiki of linked pages, and nothing is written without your approval.**

An empty template for any topic and any language, built for [Claude Code](https://claude.com/claude-code). Everything is plain Markdown, so you can read and edit it in [Obsidian](https://obsidian.md).

Inspired by Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

## Why

Notes pile up: documents, meeting notes, chats with an AI. When you need something, you search through all of it again.

Asking an AI about those files has the same problem. With RAG (retrieval-augmented generation), it looks for loose fragments and starts from zero on every question.

Karpathy's idea is to do that work once. The AI reads each source, files what matters into a wiki, and keeps the wiki up to date. Each new source makes it better.

## How it works

```text
 your files            your OK             the wiki
 _inbox/  ──────►  Claude proposes  ──────►  linked pages
                   where each piece          + index
                   goes                      + warnings
```

For each piece of new material, Claude proposes one of four things:

- **Add** it to a page that already exists.
- **Create** a new page.
- **Skip** it, because it is already there.
- **Ask you**, because it contradicts a page.

## Quick start

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) and [Claude Code](https://claude.com/claude-code). Obsidian is optional.

1. Press **Use this template** on GitHub and create your repository. **Make it private:** it will hold your notes.
2. Clone it and open the folder in Claude Code.
3. Type `/kb-setup`. It asks for your topic, purpose and language, then proposes the folders.
4. Put files in `_inbox/` and type `/kb-ingest`.

## Using it

- **Add material:** drop it in `_inbox/` and type `/kb-ingest`.
- **Ask:** use plain words. Claude answers from your pages, names the ones it used, and says when something is not covered.
- **Edit:** change any page by hand, then run `node _tools/kb.js .` to refresh the index.

## What a page looks like

One idea per page, with a permanent ID and links to related pages:

```markdown
---
id: C-WAT-01
title: "Drip irrigation"
type: concept
hub: "[[hub-watering]]"
source: "gardening-course.pdf"
---

# [C-WAT-01] Drip irrigation

Water goes straight to the roots, a little at a time.

**See:** [[C-WAT-02-mulching]]
```

## What is inside

- `concepts/`, `cases/`, `guides/`, `references/`: your pages. `/kb-setup` adapts these folders to your topic.
- `_inbox/`: where new material goes.
- `_schema.md`: the rules Claude follows.
- `_config.json`: topic, language and folders.
- `_tools/kb.js`: builds the index and finds broken links, repeated IDs and misplaced pages. No dependencies.
- `.claude/skills/`: the two commands, `/kb-setup` and `/kb-ingest`.

## What comes from Karpathy, and what is different

**From LLM Wiki:** a wiki maintained by the AI, a schema file with the rules, an index the AI reads first, a log, and Git and Obsidian around it.

**Different here:**

- **You approve every change.** In the original, the AI owns the wiki. Here the text is yours.
- **Permanent IDs.** Pages can be renamed without losing track of them.
- **A script checks the structure**, so that part does not depend on the AI. It does not check whether the content is true.
- **Any language**, chosen at setup.

This project is not affiliated with Andrej Karpathy.
