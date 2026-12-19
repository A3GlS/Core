# Contributing to DocMtrix

Welcome! We value reproducible findings, not PR quantity.

## Your first contribution

1. Pick an issue with an agreed scope, or propose a new one with a minimal example.
2. Clone your fork and install Node.js 22 or 24.
3. Run the existing test suite with `npm ci` and `npm test`.
4. Create a branch. Add a narrow test that demonstrates the issue.
5. Implement the smallest correction and run `npm test`.
6. Open a PR explaining the behavior before and after. Link the agreed issue.

Do not post real credentials, proprietary documentation, or unrelated refactors.
Use a synthetic fixture.

## Repository map

- `src/markdown.js`: fence and step parsing.
- `src/rules/`: independent checks. To add a rule, use a stable ID and only
  check shell labels it supports.
- `src/index.js`: scanner and coverage engine.
- `src/cli.js`: file input, output and exit codes.
- `test/`: focused scanner and CLI tests.

Good first contributions include a real missed/false-positive case, a fixture
for a shell alias, or a documented parser limitation. Each new rule needs both
positive and negative tests. Do not add cosmetic rules or artificially split
work just to create more issues.

## Review expectations

Maintainers should provide clear feedback, avoid scope creep, and merge only
tested work with a real benefit. An assignment is not a merge guarantee.
Treat contributors respectfully and avoid harassment. No prior OSS experience
is required.
