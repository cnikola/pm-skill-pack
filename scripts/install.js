#!/usr/bin/env node
// Installs the built pack into a project.
// Usage: node scripts/install.js --target claude|cursor --dir <project-path>
// Existing context-kit files are never overwritten (they hold the user's context).
const fs = require('fs');
const path = require('path');

const argv = process.argv.slice(2);
const args = {};
argv.forEach((a, i) => { if (a.startsWith('--')) args[a.slice(2)] = argv[i + 1]; });
const target = args.target;
const dir = args.dir && path.resolve(args.dir);
if (!['claude', 'cursor'].includes(target) || !dir) {
  console.error('Usage: node scripts/install.js --target claude|cursor --dir <project-path>');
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
console.log(`\nDone. Open the project in ${target === 'claude' ? 'Claude Code and type /pm' : 'Cursor and type @pm in chat'} to start.`);
