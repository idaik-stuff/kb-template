# Knowledge base template

**Drop your notes in a folder. Claude turns them into a wiki of linked pages, and nothing is written without your approval.**

An empty template for any topic and any language, built for [Claude Code](https://claude.com/claude-code). Everything is plain Markdown, so you can read and edit it in [Obsidian](https://obsidian.md).

It combines two ideas: an **LLM wiki** to store knowledge, after [Andrej Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f), and **agentic search** to find it. No vector database, no embeddings.

## Why

Notes pile up: documents, meeting notes, chats with an AI. When you need something, you search through all of it again.

Asking an AI about those files has the same problem. Classic RAG (retrieval-augmented generation) picks the fragments most similar to your question and starts from zero every time.

This template replaces both halves of that:

- **LLM wiki, for writing.** The work of understanding is done once. The LLM (large language model) reads each source and files what matters into linked pages, so every new source makes the wiki better.
- **Agentic search, for reading.** Claude looks for the answer the way a person would: it reads the index, opens the pages that fit, and keeps looking if it needs more. Then it tells you which pages it used.

Each idea helps the other: a tidy wiki is easy to search, so a plain index is enough.

## How it works

```text
 your files            your OK             the wiki
 _inbox/  ──────►  Claude proposes  ──────►  linked pages
                   where each piece          + index
                   goes                      + warnings
```

This is **AI-maintained documentation that can be checked against its sources**. The AI that writes can make mistakes or invent things, so a second, adversarial agent can compare its work with your original files. It looks for anything invented, changed, lost or credited to the wrong file. What the two agents cannot settle comes to you, with the original words next to it.

The check is optional. Setup asks whether to run it on every ingest, which is slower and costs more. For simple projects, leave it off and type `/kb-check` when you want it.

For each piece of new material, Claude proposes one of four things:

- **Add** it to a page that already exists.
- **Create** a new page.
- **Skip** it, because it is already there.
- **Ask you**, because it contradicts a page.

## Quick start

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) and [Claude Code](https://claude.com/claude-code). Obsidian is optional.

1. Press **Use this template** on GitHub and create your repository. **Make it private:** it will hold your notes.
2. Clone it and open the folder in Claude Code.
3. Type `/kb-setup`. It asks for your topic, purpose and language, and whether to check facts automatically, then proposes the folders.
4. Put files in `_inbox/` and type `/kb-ingest`.

## Using it

- **Add material:** drop it in `_inbox/` and type `/kb-ingest`.
- **Ask:** use plain words. Claude searches your pages (agentic search), names the ones it used, and says when something is not covered.
- **Check:** type `/kb-check` to compare pages with your original files.
- **Edit:** change any page by hand, then run `node _tools/kb.js .` to refresh the index.

## What a page looks like

One idea per page, with a permanent ID and links to related pages:

```markdown
---
id: C-WAT-01
title: "Drip irrigation"
type: concept
hub: "[[hub-watering]]"
sources:
  - "gardening-course.pdf"
---

# [C-WAT-01] Drip irrigation

Water goes straight to the roots, a little at a time.

**See:** [[C-WAT-02-mulching]]
```

## What is inside

- `concepts/`, `cases/`, `guides/`, `references/`: your pages. `/kb-setup` adapts these folders to your topic.
- `_inbox/`: where new material goes.
- `_schema.md`: the rules Claude follows.
- `_config.json`: topic, language, folders and whether facts are checked automatically.
- `_tools/kb.js`: builds the index and finds broken links, repeated IDs and misplaced pages. No dependencies.
- `.claude/agents/kb-fact-checker.md`: the agent that checks pages against your files. Read-only.
- `.claude/skills/`: the three commands, `/kb-setup`, `/kb-ingest` and `/kb-check`.

## What comes from Karpathy, and what is different

**From LLM Wiki:** a wiki maintained by the AI, a schema file with the rules, an index the AI reads first, a log, and Git and Obsidian around it.

**Different here:**

- **You approve every change.** In the original, the AI owns the wiki. Here the text is yours.
- **Permanent IDs.** Pages can be renamed without losing track of them.
- **A second agent can check the facts** against your files. It checks that pages are faithful to the sources, not that the sources are right, and it can miss things.
- **A script checks the structure**, so that part does not depend on the AI.
- **Any language**, chosen at setup.

This project is not affiliated with Andrej Karpathy.
