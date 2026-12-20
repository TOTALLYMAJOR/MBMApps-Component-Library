# Silicon UI checkout

Pinned upstream: https://github.com/teamofsilicons/silicon-ui/tree/397146334e7fda5c38fd20c9f9e23811352aea1d

100 cataloged registry items (22 blocks, 78 UI components), plus six support/dependency items. Each public/r/*.json contains actual implementation files under files[].content and installation targets under files[].target, not just links. Keep the original bundles intact for provenance. The retained registry.json describes the upstream registry; only the 106 items listed in the dated verification manifest were copied. All declared registry dependencies of the selected items are present. Package versions, imports and runtime compatibility have not been qualified.

## Use from a checkout

1. Inspect catalog/components.json and the dated prompts file. Select the smallest suitable item.
2. Open its local public/r/<name>.json, review every embedded source file and declared dependency, and recursively review local dependency bundles by name (including silicon-foundation and silicon-motion-tokens). Do not automatically follow mutable remote URLs.
3. Copy the reviewed files[].content to mapped targets in the consuming application, preserving relative imports. Reconcile existing files before overwriting; never replace host auth, business logic or state authority. Apply foundation CSS deliberately, review React 19/ES2023 requirements and package versions, and install only approved dependencies.
4. Replace sample assets, links and data; retain upstream license and relevant third-party attribution. Media binaries were not acquired. Build, test keyboard/reduced-motion behavior and verify the actual workflow before considering a component qualified.

Upstream docs: https://ui.teamofsilicons.com/ . No production integration or savings claim.
