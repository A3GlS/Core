# Proposed roadmap

This is a direction, not a commitment or a claim of adoption.

## v0.1 — Validate the problem

- Static shell-label checks and opt-in coverage (initial implementation).
- Reproduce 10 genuine documentation mistakes in public, permissively reusable
  synthetic fixtures; record false positives and misses.
- Ask at least 5 maintainers whether they would use or contribute to the tool.
- Pilot the CLI in 2 willing repositories. Prefer actual usefulness over stars.

## v0.2 — Reliable core

- Improve Markdown parsing and test nested fences, frontmatter, code examples.
- Add configuration, selective rule enablement, severity and suppressions.
- Improve shell semantics conservatively, with evidence-based test fixtures.
- Add machine-readable reporting examples, CI usage and changelog.
- Publish stable releases only after name/license and release ownership are resolved.

## v0.3 — Ecosystem

- GitHub Actions annotations with injection-safe escaping, SARIF output.
- Editor integration for live diagnostics.
- Rule API with compatibility guarantees, developer docs and community ownership.
- Study whether documentation site generators need native adapters.
- Explore localization of diagnostics and accessibility.

## Long-term mentorship themes (proposals, contingent on demand)

1. Markdown AST parser and source-map diagnostics: robust coverage across nested
   structures and supported Markdown flavors.
2. Multi-document setup-step graph: stable cross-reference, incremental scanning,
   and monorepo-scale reports.
3. Editor integration using a language server: diagnostics, explicit quick-fix
   proposals, tests across environments.
4. Portable rule plugin system: standard interfaces, compatibility, security
   constraints, and engine benchmarks.

## Community and sustainability

Keep open RFCs, triage issues weekly, document governance, and recruit independent
maintainers able to review and release. Track active users, repeat contributors,
accepted changes, median review time, false-positive rate, and release cadence.
Mentoring program eligibility alone does not guarantee acceptance; consult the
official program rules and mentoring capacity before applying.
