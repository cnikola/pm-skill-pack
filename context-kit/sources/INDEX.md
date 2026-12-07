# Context sources

Everything the four context files are built from. The context files are a **compiled view** of the
active sources below. The Context Generator rebuilds them from here when you add, replace or remove
a source, so nothing you said or uploaded is lost between sessions.

- One file per source in this folder, with frontmatter: `source`, `original`, `added`, `status`
  (`active` | `replaced` | `removed`), `replaced_by`, `feeds`.
- `interview-YYYY-MM-DD.md` holds interview answers. `manual-notes.md` holds facts you added or
  corrected by hand (including approved "Context gaps"). Manual notes always win over documents.
- ⚠️ This folder may contain internal documents. Add `context-kit/sources/` to `.gitignore` if they
  must not be committed.

| Source file | What it is | Added | Status | Feeds |
| --- | --- | --- | --- | --- |
