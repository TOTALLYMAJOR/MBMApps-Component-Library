# MBMApps Component Library

License-aware, source-pinned reusable frontend components to reduce engineering time across MBMApps projects.

## Rules
- Discovered is not acquired. Acquisition requires retrieved source and upstream blob SHA.
- Never infer licenses. Unknown terms mean metadata-only; do not redistribute code.
- Preserve notices and attribution.
- Track discovered, acquired, audited, tested, qualified, rejected and deferred separately.
- Do not mark tested or qualified without reproducible evidence.
- Deduplicate by canonical URL, upstream path and content hash.

## Structure
- `catalog/components.json`: machine-readable records.
- `catalog/schema.json`: record schema.
- `catalog/sources.json`: upstream source registry.
- `prompts/`: agent instructions.
- `daily-batches/`: dated acquisition reports.
- `components/`: code where license permits.
- `licenses/`: retained license texts.

Daily target: 100 unique candidates; report lifecycle counts separately.