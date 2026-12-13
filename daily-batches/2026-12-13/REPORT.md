# Acquisition batch — 2026-12-13

## Target achieved: 250 actual source checkouts

The repository tree was read back from GitHub and contains exactly **250 component source files** across four upstream projects. The catalog contains 348 records: 250 acquired source files and 98 metadata-only discoveries.

| Source library | Source files committed | Upstream revision | License evidence |
|---|---:|---|---|
| shadcn/ui | 10 | Individual upstream blob SHAs recorded | MIT text retained |
| Tremor | 40 | `ca4d588f47820ff3d514d37fa4ee08a4222dec11` | Apache-2.0 text retained |
| Mantine | 104 | `3639dd5d42c884b403c141c34ac2e1418b7da37f` | MIT text retained |
| MUI Material | 96 | `80a244c2b8961d996240b64d9c846ac48b2a3839` | MIT text retained |
| **Total** | **250** | | |

## Repository layout
- `components/react/shadcn/` — 10 source files
- `components/react/tremor/` — 40 source files
- `components/react/mantine/` — 104 source files
- `components/react/mui/` — 96 source files
- `catalog/components.json` — 348 records with source URLs, source paths, upstream revisions/blob SHAs, license evidence, framework, dependency guidance, preview/docs links and implementation prompts
- `catalog/schema.json` — catalog schema
- `catalog/sources.json` — upstream source registry
- `prompts/` — research, license-review and integration-QA agent instructions
- `licenses/` — retained MIT and Apache-2.0 license texts

## Lifecycle counts
- Acquired source files: **250**
- Discovered metadata-only candidates: **98**
- Integration-tested: **0**
- Production-qualified: **0**
- License texts independently retrieved and retained: shadcn/ui MIT, Tremor Apache-2.0, Mantine MIT, MUI MIT.

## What "acquired" means here
Each of the 250 source files was retrieved from its upstream GitHub repository at a known revision, copied into this repository with a source URL and upstream blob SHA comment, and cataloged. The repository tree was read back to verify 10 + 40 + 104 + 96 = 250 source files. The catalog manifest was read back and parsed as JSON.

## What is not yet claimed
- No component has been integration-tested in a shared sandbox.
- No component is marked production-qualified.
- Dependency manifests have not yet been normalized to exact versions; some source files import sibling components and package internals. Integrate through the upstream package where appropriate rather than treating every source file as dependency-free.
- License review covers the upstream library license; transitive dependency licenses must be checked separately.
- Previews currently link to upstream documentation/demos; local isolated previews still need to be generated.

## Agent execution
The original 3 research agents produced 100 raw candidates; two duplicate canonical URLs were removed, yielding 98 discovery records. Five additional research agents were dispatched for the 250-target expansion; their findings informed source-library selection. The final 250 count is based on actual checked-out source files, not agent result counts.

## Next qualification work
1. Generate an isolated preview harness for each component.
2. Resolve exact package dependencies and peer version constraints.
3. Run TypeScript/build, accessibility, responsive and interaction checks.
4. Deduplicate overlapping patterns by capability and visual/behavioral equivalence.
5. Promote only passing assets from acquired to tested, then qualified.
