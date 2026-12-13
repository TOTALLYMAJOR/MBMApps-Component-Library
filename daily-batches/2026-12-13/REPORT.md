# Acquisition batch — 2026-12-13

## Target and outcome
100 component candidates targeted. Three parallel research agents returned 100 raw results; two duplicate canonical URLs were removed. The catalog now contains **108 unique records**: 10 acquired source files and 98 discovered metadata candidates.

## Agent execution
- CSS/community researcher: 35 results, 35 unique additions.
- React/animation researcher: 35 results, 35 unique additions.
- Business-application researcher: 30 results, 28 unique additions after deduplication.
- Job identifiers and evidence: `catalog/agent-jobs.json`.

## Actual source files acquired
10 real React/TypeScript source files retrieved from shadcn/ui and committed under `components/react/shadcn/`:
- `card.tsx`
- `button.tsx`
- `input.tsx`
- `textarea.tsx`
- `badge.tsx`
- `skeleton.tsx`
- `separator.tsx`
- `table.tsx`
- `alert.tsx`
- `checkbox.tsx`

The upstream shadcn/ui MIT LICENSE.md was retrieved and retained in `licenses/shadcn-ui-MIT.txt`. Source headers record upstream file blob SHAs. All 10 paths were read back successfully from this repository. The manifest parses as valid JSON and contains 108 records.

## Lifecycle counts
- Acquired: 10
- Discovered metadata-only: 98
- Integration-tested: 0
- Production-qualified: 0
- Rejected duplicates: 2

## License and provenance
- shadcn/ui repository MIT license text verified and retained.
- Uiverse candidates reported MIT labels on their component pages, but no independent license file was verified; they remain metadata-only.
- Aceternity/21st.dev candidates with unknown terms remain metadata-only.
- ReUI, Preline, Shoelace and other reported licenses require independent review before copying.
- Candidate URLs/prompts are research leads, not verified source-code checkouts.

## Important integration note
The shadcn files import a project-specific `cn` utility and some use package dependencies. They are acquired but not tested or production-qualified. Confirm dependencies and project conventions before integrating.
