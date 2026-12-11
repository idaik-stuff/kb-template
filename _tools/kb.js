// Rebuilds _index.md, _warnings.md and _hubs/ from the pages. No dependencies.
// Usage: node _tools/kb.js [knowledge base folder]   (default: the folder above _tools)
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const readText = (p) => fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
const readJson = (name) => {
  try {
    return JSON.parse(readText(path.join(root, name)));
  } catch (err) {
    console.error(`Cannot read ${name}: ${err.message}`);
    process.exit(1);
  }
};
const config = readJson('_config.json');
const manifest = readJson('_manifest.json');
const { folders, labels, maxLinks = 5 } = config;
const MARK = '<!-- kb:generated -->';
const ROOT_FILES = ['README.md', 'CLAUDE.md'];
const natural = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const warnings = [];
const pages = [];
const known = new Set(); // every link target that exists, in lower case

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (/^[._]/.test(e.name) || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    const file = path.relative(root, full).replace(/\\/g, '/');
    if (e.isDirectory()) walk(full);
    else if (!e.name.endsWith('.md')) known.add(e.name.toLowerCase());
    else if (dir === root) {
      if (!ROOT_FILES.includes(e.name)) warnings.push(`${file}: page outside the folders, not indexed`);
    } else pages.push(parse(file, readText(full)));
  }
}

function parseFields(text) {
  const fields = {};
  const fm = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  let key = '';
  for (const line of fm ? fm[1].split('\n') : []) {
    const item = line.match(/^\s*-\s+(["']?)(.+?)\1\s*$/);
    if (item && key) fields[key] = fields[key] ? `${fields[key]}, ${item[2]}` : item[2];
    const kv = line.match(/^([\w-]+):\s*(.*?)\s*$/);
    if (kv) key = kv[1];
    if (kv) fields[kv[1]] = kv[2].replace(/^(["'])(.*)\1$/, '$2');
  }
  return { fields, rest: fm ? text.slice(fm[0].length) : text };
}

function parse(file, text) {
  const name = path.posix.basename(file, '.md');
  const { fields, rest } = parseFields(text);
  const body = rest.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const heading = body.match(/^# \[([^\]]+)\] (.+)$/m);
  known.add(name.toLowerCase());
  const hub = (fields.hub || '').replace(/^\[\[|\]\]$/g, '');
  return { file, name, fields, body, heading, hub, id: fields.id, title: heading ? heading[2].trim() : fields.title || name };
}

// An archived page keeps its ID forever: a new page must not take it.
const archived = new Map();
function walkArchive(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkArchive(full);
    else if (e.name.endsWith('.md')) {
      const { id } = parseFields(readText(full)).fields;
      if (id) archived.set(id, path.relative(root, full).replace(/\\/g, '/'));
    }
  }
}

walk(root);
walkArchive(path.join(root, '_archive'));
pages.sort((a, b) => natural(a.id || a.name, b.id || b.name));

const hubs = new Map();
const seen = new Map();
for (const p of pages) {
  const warn = (msg) => warnings.push(`${p.file}: ${msg}`);
  const folder = folders[p.file.split('/')[0]];
  if (!folder) warn('folder not in _config.json');
  if (!p.id) warn('no id');
  else {
    if (seen.has(p.id)) warn(`id ${p.id} is also in ${seen.get(p.id)}`);
    seen.set(p.id, p.file);
    if (archived.has(p.id)) warn(`id ${p.id} belongs to an archived page: ${archived.get(p.id)}`);
    if (!p.name.startsWith(`${p.id}-`)) warn('the file name does not start with the id');
    if (folder && !p.id.startsWith(`${folder.prefix}-`)) warn(`the id should start with ${folder.prefix}-`);
    if (!manifest.ids || !Object.hasOwn(manifest.ids, p.id)) warn(`id ${p.id} is not in _manifest.json`);
    if (!p.heading) warn('no "# [ID] Title" heading');
    else if (p.heading[1] !== p.id) warn('the heading and the id do not match');
  }
  if (folder && p.fields.type !== folder.type) warn(`type should be ${folder.type}`);
  if (!/[^\s"',\[\]-]/.test(p.fields.sources || '')) warn('no sources');
  if (!p.hub) warn('no hub');
  else if (!/^hub-[\p{L}\p{N}-]+$/u.test(p.hub)) {
    warn(`hub name not valid: ${p.hub}`);
    p.hub = '';
  } else {
    if (!hubs.has(p.hub)) hubs.set(p.hub, []);
    hubs.get(p.hub).push(p);
    known.add(p.hub.toLowerCase());
  }
}

const LINK = /\[\[([^\]]+)\]\]/g;
for (const p of pages) {
  for (const [, inner] of p.body.matchAll(LINK)) {
    const target = inner.split(/\\?\||#/)[0].trim().split('/').pop().replace(/\.md$/i, '');
    if (target && !known.has(target.toLowerCase())) warnings.push(`${p.file}: broken link [[${inner}]]`);
  }
  const see = p.body.match(/^\*\*See:\*\*(.*)$/m);
  const count = see ? [...see[1].matchAll(LINK)].length : 0;
  if (count > maxLinks) warnings.push(`${p.file}: ${count} links in See (max ${maxLinks})`);
}

const written = [];
function write(name, text) {
  const full = path.join(root, name);
  if (fs.existsSync(full) && readText(full) === text) return;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text);
  written.push(name);
}

const head = (title) => `${MARK}\n# ${title}\n\n> ${labels.generated}\n`;
const line = (p) => `- [[${p.name}]]: ${p.title}`;

// Hubs: an existing hub title is kept, so it can be renamed by hand.
const hubTitles = new Map();
for (const hub of hubs.keys()) {
  const full = path.join(root, '_hubs', `${hub}.md`);
  const old = fs.existsSync(full) && readText(full).match(/^# (.+)$/m);
  const words = hub.slice(4).replace(/-/g, ' ');
  hubTitles.set(hub, old ? old[1].trim() : words.charAt(0).toUpperCase() + words.slice(1));
}
for (const [hub, list] of hubs) write(`_hubs/${hub}.md`, `${head(hubTitles.get(hub))}\n${list.map(line).join('\n')}\n`);
const hubDir = path.join(root, '_hubs');
for (const f of fs.existsSync(hubDir) ? fs.readdirSync(hubDir) : []) {
  if (!f.endsWith('.md') || hubs.has(f.slice(0, -3))) continue;
  if (!readText(path.join(hubDir, f)).startsWith(MARK)) continue; // not ours: leave it
  fs.unlinkSync(path.join(hubDir, f));
  written.push(`_hubs/${f} (removed, no pages)`);
}

let index = head(`${labels.index}: ${config.name}`);
const tops = [...new Set([...Object.keys(folders), ...pages.map((p) => p.file.split('/')[0])])];
for (const top of tops) {
  const inFolder = pages.filter((p) => p.file.startsWith(`${top}/`));
  if (!inFolder.length) continue;
  index += `\n## ${folders[top] ? folders[top].title : top}\n`;
  for (const hub of [...new Set(inFolder.map((p) => p.hub))].sort(natural)) {
    index += `\n### ${hub ? `${hubTitles.get(hub)} · [[${hub}]]` : labels.noHub}\n`;
    index += `${inFolder.filter((p) => p.hub === hub).map(line).join('\n')}\n`;
  }
}
write('_index.md', index);
write('_warnings.md', `${head(labels.warnings)}\n${warnings.length ? warnings.map((w) => `- ${w.replace(/\[\[|\]\]/g, '')}`).join('\n') : labels.none}\n`);

if (!config.setupDone) console.log('This is still the empty template: run /kb-setup in Claude Code.');
console.log(`Pages: ${pages.length} · hubs: ${hubs.size}`);
console.log(`Written: ${written.join(', ') || 'nothing changed'}`);
console.log(`Warnings: ${warnings.length ? `\n- ${warnings.join('\n- ')}` : 'none'}`);
