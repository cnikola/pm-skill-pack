#!/usr/bin/env node
// Installs the built pack into a project.
// Usage: node scripts/install.js --target claude|cursor --dir <project-path> [--allow-writes] [--always-on]
// Existing context-kit files are never overwritten (they hold the user's context).
// --allow-writes (Claude Code only, opt-in): adds permission rules to the project's
// .claude/settings.json so saving to context-kit/ and artefacts/ doesn't prompt.
// --always-on (Claude Code only, opt-in): adds a short block to the project's CLAUDE.md so the
// Product Agent handles product requests from the first message, without typing /pm.
const fs = require('fs');
const path = require('path');

const argv = process.argv.slice(2);
const args = {};
argv.forEach((a, i) => {
  if (!a.startsWith('--')) return;
  const next = argv[i + 1];
  args[a.slice(2)] = next === undefined || next.startsWith('--') ? true : next;
});
const target = args.target;
const dir = args.dir && path.resolve(args.dir);
if (!['claude', 'cursor'].includes(target) || !dir) {
  console.error('Usage: node scripts/install.js --target claude|cursor --dir <project-path> [--allow-writes] [--always-on]');
  process.exit(1);
}

const ROOT = path.resolve(__dirname, '..');
const src = path.join(ROOT, 'dist', target === 'claude' ? 'claude-skills' : 'cursor-rules');
if (!fs.existsSync(src)) {
  console.error('dist/ not built yet. Run: node scripts/build.js');
  process.exit(1);
}
const dest = path.join(dir, target === 'claude' ? '.claude/skills' : '.cursor/rules');
fs.mkdirSync(dest, { recursive: true });
fs.cpSync(src, dest, { recursive: true, force: true });
console.log(`✔ Skills installed → ${dest}`);

// Copy context-kit templates (incl. sources/INDEX.md) without touching anything that exists.
const ctxSrc = path.join(ROOT, 'context-kit');
for (const rel of fs.readdirSync(ctxSrc, { recursive: true })) {
  const from = path.join(ctxSrc, rel);
  const to = path.join(dir, 'context-kit', rel);
  if (fs.statSync(from).isDirectory()) { fs.mkdirSync(to, { recursive: true }); continue; }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (fs.existsSync(to)) console.log(`  • kept existing context-kit/${rel}`);
  else { fs.copyFileSync(from, to); console.log(`  • added context-kit/${rel} (template)`); }
}

// Opt-in: pre-approve the pack's own writes for every turn, not just the turn a skill starts.
// Merges into existing settings; never removes or changes rules that are already there.
const ALLOW_RULES = [
  'Edit(context-kit/**)',
  'Edit(artefacts/**)',
  'Skill',
  'Bash(python3 .claude/skills/*/extract_text.py *)',
  // Skills run the reader by its full path (${CLAUDE_SKILL_DIR} expands to an absolute path),
  // which the relative rule above doesn't match. Re-run the installer if the project moves.
  `Bash(python3 ${dir}/.claude/skills/*/extract_text.py *)`,
];
if (args['allow-writes'] && target !== 'claude') {
  console.log('\n  • --allow-writes only applies to Claude Code; ignored for Cursor.');
} else if (args['allow-writes']) {
  const file = path.join(dir, '.claude', 'settings.json');
  let settings = {};
  let ok = true;
  if (fs.existsSync(file)) {
    try { settings = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {
      ok = false;
      console.error(`\n✘ ${file} is not valid JSON (${e.message}); left it unchanged.`);
      console.error('  Fix it, or add the rules by hand (see README, "Permissions and file formats").');
    }
  }
  if (ok) {
    settings.permissions = settings.permissions || {};
    const allow = (settings.permissions.allow = settings.permissions.allow || []);
    const added = ALLOW_RULES.filter((r) => !allow.includes(r));
    allow.push(...added);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');
    console.log(`\n✔ Permission rules → ${file}`);
    ALLOW_RULES.forEach((r) => console.log(`  • ${added.includes(r) ? 'added' : 'already there'} ${r}`));
    console.log('  Claude Code applies project rules once you trust this folder (it asks the first time you open it).');
  }
}

// Opt-in: make the Product Agent the default for product work in every session.
// The block sits between markers, so re-running replaces it instead of adding a second copy.
const START = '<!-- pm-skill-pack:start -->';
const END = '<!-- pm-skill-pack:end -->';
const BLOCK = `${START}
## Product Agent (PM Skill Pack)

This project uses the PM Skill Pack. Product context lives in \`context-kit/\` and saved outputs in \`artefacts/\`.

- When the user's message is about the product (ideas, discovery, interviews, assumptions, experiments, prioritisation, PRDs, stories, launch, or "what should I do next?"), or is a greeting, load the \`pm\` skill first (\`/pm\`) and follow it, unless it is already loaded in this conversation.
- For anything else (code, general questions), work normally. Do not load the skill.
${END}`;
if (args['always-on'] && target !== 'claude') {
  console.log('\n  • --always-on only applies to Claude Code; ignored for Cursor.');
} else if (args['always-on']) {
  const file = path.join(dir, 'CLAUDE.md');
  const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const i = existing.indexOf(START);
  const j = existing.indexOf(END);
  let next;
  let action;
  if (i !== -1 && j > i) {
    next = existing.slice(0, i) + BLOCK + existing.slice(j + END.length);
    action = 'updated in';
  } else {
    next = existing ? `${existing.replace(/\s*$/, '')}\n\n${BLOCK}\n` : `${BLOCK}\n`;
    action = existing ? 'appended to' : 'created';
  }
  if (next === existing) console.log(`\n✔ Product Agent block already up to date in ${file}`);
  else {
    fs.writeFileSync(file, next);
    console.log(`\n✔ Product Agent block ${action} ${file}`);
  }
  console.log('  The agent now starts on product requests without /pm. Remove the block between the pm-skill-pack markers to undo.');
}
const how = target === 'cursor' ? 'Cursor and type @pm in chat'
  : args['always-on'] ? 'Claude Code and describe what you want to work on (or type /pm)' : 'Claude Code and type /pm';
console.log(`\nDone. Open the project in ${how} to start.`);
