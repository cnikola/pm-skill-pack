#!/usr/bin/env node
// Compiles canonical skills/ + context-kit/ into platform packages in dist/.
// Usage: node scripts/build.js [--check]   (--check validates only, writes nothing)
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILLS = path.join(ROOT, 'skills');
const CTX = path.join(ROOT, 'context-kit');
const DIST = path.join(ROOT, 'dist');
const CATEGORIES = ['onboarding', 'framing', 'discovery', 'validation', 'prioritisation', 'definition', 'delivery', 'launch', 'measure'];
const TRACKS = ['0-to-1', '1-to-N'];
const WRITABLE = ['context-kit', 'artefacts']; // the only folders a skill may declare in `writes`
const EXTRACTOR = path.join(ROOT, 'tools', 'extract_text.py');
const STAGES = { 1: 'Frame the opportunity', 2: 'Customer discovery', 3: 'Validate assumptions', 4: 'Scope MVP & draft PRD', 5: 'Delivery prep', 6: 'Launch & learn' };
const REQUIRED_KEYS = ['name', 'version', 'trigger', 'title', 'category', 'summary', 'description',
  'tracks', 'requires_context', 'optional_context', 'produces_context', 'required_inputs', 'model_tier', 'next'];
const SECTIONS = ['Role & Objective', 'Context Dependencies', 'Input Gate', 'Execution Steps',
  'Output Schema', 'Anti-Patterns'];
const CHAT_INSTRUCTIONS_LIMIT = 8000; // Custom GPT instruction limit
const CHAT_KNOWLEDGE_LIMIT = 20; // Custom GPT knowledge-file limit

// ---------- parsing ----------
function parseFrontmatter(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing YAML frontmatter`);
  const meta = {};
  for (const raw of m[1].split('\n')) {
    const line = raw.replace(/\s+#.*$/, '');
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[')) v = v.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
    else if (v === 'null') v = null;
    meta[kv[1]] = v;
  }
  return { meta, body: m[2].replace(/<!--[\s\S]*?-->\n*/g, '').trim() };
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.md') && e.name !== '_TEMPLATE.md' ? [p] : [];
  });
}

const contextFiles = fs.readdirSync(CTX).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
const ctxExists = (ref) => fs.existsSync(path.join(CTX, `${ref}.md`)); // also allows sources/INDEX
const skills = walk(SKILLS).map((file) => ({ file: path.relative(ROOT, file), ...parseFrontmatter(fs.readFileSync(file, 'utf8'), file) }));
const byName = Object.fromEntries(skills.map((s) => [s.meta.name, s]));

// ---------- validation ----------
const errors = [];
const triggers = new Set();
for (const { file, meta, body } of skills) {
  const err = (msg) => errors.push(`${file}: ${msg}`);
  REQUIRED_KEYS.filter((k) => !(k in meta)).forEach((k) => err(`missing frontmatter key "${k}"`));
  if (triggers.has(meta.trigger)) err(`duplicate trigger "${meta.trigger}"`);
  triggers.add(meta.trigger);
  if (![...CATEGORIES, 'core'].includes(meta.category)) err(`unknown category "${meta.category}"`);
  if (meta.chat_bundle !== undefined && !/^[a-z0-9-]+$/.test(meta.chat_bundle || '')) err('"chat_bundle" must be a kebab-case file name');
  if (meta.chat_bundle && skills.some((o) => o.meta.trigger === meta.chat_bundle)) err(`"chat_bundle: ${meta.chat_bundle}" clashes with a trigger`);
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((h) => h[1].trim());
  const found = SECTIONS.map((s) => headings.indexOf(s));
  SECTIONS.forEach((s, i) => found[i] === -1 && err(`missing section "## ${s}"`));
  if (found.every((i) => i >= 0) && found.some((v, i) => i && v < found[i - 1])) err('contract sections out of order');
  [...(meta.requires_context || []), ...(meta.optional_context || []), ...(meta.produces_context || []),
    ...(meta.requires_one_of || []).filter((c) => !c.startsWith('artefact:'))]
    .filter((c) => !contextFiles.includes(c)).forEach((c) => err(`unknown context file "${c}"`));
  (meta.requires_one_of || []).filter((c) => c.startsWith('artefact:') && !byName[c.slice(9)])
    .forEach((c) => err(`"${c}" references unknown skill`));
  (meta.tracks || []).filter((t) => !TRACKS.includes(t)).forEach((t) => err(`unknown track "${t}"`));
  (meta.writes || []).filter((w) => !WRITABLE.includes(w)).forEach((w) => err(`"writes" may only list ${WRITABLE.join(', ')}; got "${w}"`));
  const staged = (meta.tracks || []).includes('0-to-1') && !['core', 'onboarding'].includes(meta.category);
  if (staged && !STAGES[meta.stage] && meta.stage !== 'any') err('0-to-1 skills need "stage: 1–6" or "stage: any"');
  const after = Number(meta.available_after);
  if (staged && !(meta.available_after != null && Number.isInteger(after) && after >= 0 && after <= 5)) err('0-to-1 skills need "available_after: 0–5"');
  else if (staged && STAGES[meta.stage] && after >= Number(meta.stage)) err(`"available_after: ${after}" must be before its own stage ${meta.stage}`);
  (meta.next || []).filter((n) => !byName[n]).forEach((n) => err(`"next" references unknown skill "${n}"`));
  for (const [, kind, ref] of body.matchAll(/\{\{(\w+)(?::([\w/-]+))?\}\}/g)) {
    if (kind === 'ctx' && !ctxExists(ref)) err(`{{ctx:${ref}}} unknown context file`);
    else if (kind === 'skill' && !byName[ref]) err(`{{skill:${ref}}} unknown skill`);
    else if (!['ctx', 'skill', 'catalog', 'artefacts', 'fileformats', 'readfiles'].includes(kind)) err(`unknown token {{${kind}}}`);
  }
}
if (errors.length) {
  console.error(`✖ ${errors.length} contract error(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`✔ ${skills.length} skills pass the contract`);
if (process.argv.includes('--check')) process.exit(0);

// ---------- rendering ----------
const PLATFORMS = {
  claude: {
    ctx: (f) => `\`context-kit/${f}.md\``,
    artefacts: 'the `artefacts/` folder',
    readfiles: ': find files with Glob (e.g. `context-kit/*.md`, `artefacts/*`) and open them with Read. Never use Bash (`ls`, `cat`, `head`) to list or read files: it needs permission',
    fileformats: 'Read opens text, Markdown, CSV, PDF and image files directly. For `.docx`, `.pptx` or `.xlsx`, run the converter bundled with this skill as exactly `python3 ${CLAUDE_SKILL_DIR}/extract_text.py <file>` (one command, no `cd`, no quotes), and work from its output. If that fails, or for other formats (Keynote, Pages, links to online docs), ask the user to export a PDF or paste the text. Never install software to read a file.',
    skill: (s) => `the \`${s.meta.trigger}\` skill (load it with the Skill tool, i.e. \`/${s.meta.trigger}\`)`,
    invoke: (s) => `\`/${s.meta.trigger}\``,
  },
  cursor: {
    ctx: (f) => `@context-kit/${f}.md`,
    artefacts: '@artefacts/',
    readfiles: ' with your file search and read tools, not the terminal',
    fileformats: 'You can read text, Markdown, CSV and PDF files directly. For `.docx`, `.pptx` or `.xlsx`, run `python3 .cursor/rules/pm-tools/extract_text.py <file>` in the terminal and work from its output. If that fails, or for other formats, ask the user to export a PDF or paste the text. Never install software to read a file.',
    skill: (s) => `the \`@${s.meta.trigger}\` rule (read \`.cursor/rules/${s.meta.trigger}.mdc\` and follow it)`,
    invoke: (s) => `\`@${s.meta.trigger}\``,
  },
  chat: {
    ctx: (f) => `the knowledge file \`${path.basename(f)}.md\``,
    artefacts: 'earlier outputs the user pastes or uploads',
    readfiles: ' from the knowledge files',
    fileformats: 'You can read uploaded PDF, Word, PowerPoint, spreadsheet and text files. If one cannot be read, ask the user to export it as PDF or paste the text.',
    catalogFile: 'pm-catalog.md', // keeps instructions under the Custom GPT limit
    // chat_bundle: several skills share one knowledge file, to stay under the Custom GPT file limit
    skill: (s) => (s.meta.chat_bundle
      ? `the "${s.meta.title}" section of the knowledge file \`${s.meta.chat_bundle}.md\` (open it and follow that section exactly)`
      : `the knowledge file \`${s.meta.trigger}.md\` (open it and follow it exactly)`),
    invoke: (s) => (s.meta.chat_bundle ? `\`${s.meta.chat_bundle}.md\` > ${s.meta.title}` : `\`${s.meta.trigger}.md\``),
  },
};

function catalog(p) {
  const label = (c) => c[0].toUpperCase() + c.slice(1);
  const short = (list) => (list || []).map((c) => c.split('-')[0]).join(', ');
  const oneOf = (c) => (c.startsWith('artefact:') ? `a saved ${byName[c.slice(9)].meta.title} output` : c.split('-')[0]);
  const needs = (m) => [short(m.requires_context), m.requires_one_of ? `one of ${m.requires_one_of.map(oneOf).join(' or ')}` : '']
    .filter(Boolean).join(' + ') || '—';
  const cells = (s, onTrack) => [`**${s.meta.title}**`, s.meta.summary, p.invoke(s), needs(s.meta),
    (s.meta.required_inputs || []).join('; ') || '—',
    (s.meta.next || []).filter((x) => byName[x].meta.tracks.includes(onTrack)).map((x) => byName[x].meta.title).join(', ') || '—'];
  const on = (t) => skills.filter((s) => s.meta.tracks.includes(t) && s.meta.category !== 'core');
  const byTitle = (a, b) => a.meta.name.localeCompare(b.meta.name);

  // 0-to-1: one table, ordered by lifecycle stage (utilities last). No fixed numbers:
  // the home screen numbers only what's available now.
  const stageNo = (s) => (s.meta.stage === 'any' ? 99 : Number(s.meta.stage));
  const zero = on('0-to-1').filter((s) => s.meta.category !== 'onboarding')
    .sort((a, b) => stageNo(a) - stageNo(b) || byTitle(a, b))
    .map((s) => {
      const stage = s.meta.stage === 'any' ? 'Any (utility)' : `${s.meta.stage}. ${STAGES[s.meta.stage]}`;
      const avail = Number(s.meta.available_after) === 0 ? 'from the start' : `after stage ${s.meta.available_after}`;
      return `| ${stage} | ${avail} | ${cells(s, '0-to-1').slice(0, 4).join(' | ')} | ${short(s.meta.produces_context) || '—'} | ${cells(s, '0-to-1').slice(4).join(' | ')} |`;
    });
  const zeroTable = `### Track: 0-to-1 (new product)\n\n0 = Manage context (${p.invoke(byName['context-generator'])})\n\n| Stage | Available | Workflow | What it does | Invoke | Needs context | Produces context | Needs input | Then try |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n${zero.join('\n')}`;

  // 1-to-N: grouped by phase
  n = 0;
  const groups = CATEGORIES.map((cat) => {
    const rows = on('1-to-N').filter((s) => s.meta.category === cat).sort(byTitle)
      .map((s) => `| ${cat === 'onboarding' ? 0 : ++n} | ${cells(s, '1-to-N').join(' | ')} |`);
    return rows.length ? `**${label(cat)}**\n\n| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |\n| --- | --- | --- | --- | --- | --- | --- |\n${rows.join('\n')}` : null;
  }).filter(Boolean);
  return `${zeroTable}\n\n### Track: 1-to-N (live product)\n\n${groups.join('\n\n')}`;
}

function render(skill, p) {
  const out = `# ${skill.meta.title}\n\n` + skill.body
    .replace(/\{\{ctx:([\w/-]+)\}\}/g, (_, f) => p.ctx(f))
    .replace(/\{\{skill:([\w-]+)\}\}/g, (_, n) => p.skill(byName[n]))
    .replace(/\{\{artefacts\}\}/g, () => p.artefacts)
    .replace(/\{\{fileformats\}\}/g, () => p.fileformats)
    .replace(/\{\{readfiles\}\}/g, () => p.readfiles)
    .replace(/\{\{catalog\}\}/g, () => (p.catalogFile ? `Read the knowledge file \`${p.catalogFile}\`: the menu for both tracks (Stage, Available, Invoke, Needs context, Produces context, Needs input, Then try).` : catalog(p)));
  if (/\{\{/.test(out)) throw new Error(`${skill.file}: unresolved token after render`);
  return out + '\n';
}

function write(rel, content) {
  const p = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
const oneLine = (s) => JSON.stringify(s); // safe YAML scalar

for (const d of ['claude-skills', 'cursor-rules', 'chat-assistant']) fs.rmSync(path.join(DIST, d), { recursive: true, force: true });

const bundles = {};
for (const s of [...skills].sort((a, b) => a.meta.name.localeCompare(b.meta.name))) {
  // Claude Code skills: dist/claude-skills/<trigger>/SKILL.md
  // allowed-tools PRE-APPROVES (no prompt while the skill is active); it does not restrict.
  // Reads are always fine; writes only to the folders the skill declares; Edit(...) also covers Write.
  const usesFiles = s.body.includes('{{fileformats}}');
  const allowed = ['Read', 'Glob', 'Grep', 'Skill',
    ...(s.meta.writes || []).map((w) => `Edit(${w}/**)`),
    ...(usesFiles ? ['Bash(python3 ${CLAUDE_SKILL_DIR}/extract_text.py *)'] : [])];
  write(`claude-skills/${s.meta.trigger}/SKILL.md`,
    `---\nname: ${s.meta.trigger}\ndescription: ${oneLine(s.meta.description)}\nallowed-tools: ${allowed.join(' ')}\n---\n\n${render(s, PLATFORMS.claude)}`);
  if (usesFiles) write(`claude-skills/${s.meta.trigger}/extract_text.py`, fs.readFileSync(EXTRACTOR, 'utf8'));
  // Cursor rules: dist/cursor-rules/<trigger>.mdc (agent-requested)
  write(`cursor-rules/${s.meta.trigger}.mdc`,
    `---\ndescription: ${oneLine(s.meta.description)}\nglobs:\nalwaysApply: false\n---\n\n${render(s, PLATFORMS.cursor)}`);
  // Custom GPT / Claude Project: product agent = instructions, everything else = knowledge
  if (s.meta.name === 'product-agent') write('chat-assistant/instructions.md', render(s, PLATFORMS.chat));
  else if (s.meta.chat_bundle) (bundles[s.meta.chat_bundle] ||= []).push(render(s, PLATFORMS.chat));
  else write(`chat-assistant/knowledge/${s.meta.trigger}.md`, render(s, PLATFORMS.chat));
}
for (const [name, parts] of Object.entries(bundles)) write(`chat-assistant/knowledge/${name}.md`, parts.join('\n---\n\n'));
write('cursor-rules/pm-tools/extract_text.py', fs.readFileSync(EXTRACTOR, 'utf8'));
for (const f of [...contextFiles, 'sources/INDEX']) write(`chat-assistant/knowledge/${path.basename(f)}.md`, fs.readFileSync(path.join(CTX, `${f}.md`), 'utf8'));
write(`chat-assistant/knowledge/${PLATFORMS.chat.catalogFile}`, `# Product Agent: Workflow Catalog\n\n${catalog(PLATFORMS.chat)}\n`);

// Custom GPT limits. Warn by default; with --strict (used in CI) they fail the build.
const strict = process.argv.includes('--strict');
const limitErrors = [];
const instr = fs.readFileSync(path.join(DIST, 'chat-assistant/instructions.md'), 'utf8').length;
if (instr > CHAT_INSTRUCTIONS_LIMIT) limitErrors.push(`chat-assistant/instructions.md is ${instr} chars (Custom GPT limit ${CHAT_INSTRUCTIONS_LIMIT}); Claude Projects are fine.`);
const knowledge = fs.readdirSync(path.join(DIST, 'chat-assistant/knowledge')).length;
if (knowledge > CHAT_KNOWLEDGE_LIMIT) limitErrors.push(`chat-assistant/knowledge has ${knowledge} files (Custom GPT limit ${CHAT_KNOWLEDGE_LIMIT}).`);
limitErrors.forEach((e) => (strict ? console.error(`✖ ${e}`) : console.warn(`⚠ ${e}`)));
if (strict && limitErrors.length) process.exit(1);
console.log(`✔ Built dist/ for claude-skills, cursor-rules, chat-assistant (${skills.length} skills, ${contextFiles.length} context files)`);
