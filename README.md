# MBMApps Component Library

A license-aware, source-pinned catalog of reusable frontend components and implementation patterns intended to reduce engineering time across MBMApps projects.

## Acquisition rules

1. A catalog entry is a **candidate** until its upstream source is retrieved and revision-pinned.
2. Never infer a license from a website's availability. Record the exact license and evidence URL, or `unknown`.
3. Do not copy code into this repository unless the upstream license permits that use. For unknown/restricted licenses, retain metadata, canonical links, and prompts only.
4. Preserve required attribution and notices verbatim.
5. Distinguish discovered, acquired, audited, tested, and qualified states. Never mark a component tested without an actual test record.
6. Deduplicate by canonical source URL, upstream repository/path, and content hash where source is available.
7. Keep framework, runtime, peer dependencies, accessibility notes, responsive behavior, and integration effort explicit.

## Structure

- `catalog/components.json` — machine-readable component records.
- `catalog/schema.json` — record schema.
- `catalog/sources.json` — upstream source registry.
- `prompts/` — reusable agent prompts for research, adaptation, and validation.
- `daily-batches/YYYY-MM-DD/` — dated acquisition manifests and reports.
- `components/` — only license-cleared, source-pinned code checked out for reuse.
- `licenses/` — license evidence and attribution records.

## Daily target

100 **new, deduplicated candidates** per daily batch. Candidate count is not the same as checked-out or qualified count. Publish a batch report with separate totals for discovered, acquired, audited, tested, qualified, rejected, and deferred.

## Agent workflow

Research agent -> source verification -> license reviewer -> dependency/framework reviewer -> integration QA -> catalog maintainer.

Agents must hand off evidence and confidence, not unsupported conclusions. The catalog maintainer is responsible for reconciliation and final status.

## Status vocabulary

`discovered`, `acquired`, `audited`, `tested`, `qualified`, `rejected`, `deferred`.

## First batch

See `daily-batches/2026-12-13/REPORT.md`. This initial batch is being assembled; entries without verified code and licensing remain metadata-only candidates.
