# Proposed starter issue backlog

These are draft issues. Confirm the behavior and demand before opening them
publicly; do not represent them as assigned or fixed.

## Beginner friendly

1. Document the distinction between Bash on Windows and PowerShell on Linux.
   Acceptance: add examples; avoid equating shell labels with OS support.
2. Add a CRLF fixture covering a misplaced marker and verify exact line numbers.
3. Add a regression test proving closing fence lengths are respected for tildes.
4. Improve CLI usage examples for Windows PowerShell where multiple files are passed.
5. Add negative fixtures with command names inside quoted strings and comments.

## Intermediate

6. Add a validated JSON config for default targets and per-document exceptions.
7. Support top-level fenced blocks using a proper Markdown AST parser;
   compare against the existing parser fixtures before replacing it.
8. Provide configurable rule severity and suppression with an explicit reason.
9. Add machine-readable rule summaries without exposing example values.

## Advanced

10. Develop an injection-safe GitHub Actions annotation reporter and fixtures.
11. Design and benchmark an incremental scanning engine for monorepos.
12. Propose an LSP-based VS Code integration with diagnostic source ranges.

Each issue should have reproduction/input, intended behavior, scope and test
criteria. No PR should be opened only for activity or a trivial typo count.
