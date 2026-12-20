# Silicon UI integration prompts — 2026-12-20

Each prompt is authored for this library; upstream code remains unmodified.

## Action button

Integrate Action button from components/silicon-ui/public/r/action-button.json. Intended job: A compact button for frequent toolbar actions.. Bind to explicit existing command handlers; verify disabled/pending/failed states, keyboard activation and that repeated clicks cannot duplicate writes. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/action-button.json
- Preview: https://ui.teamofsilicons.com/action-button
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/text-morph.json

## Dropdown menu

Integrate Dropdown menu from components/silicon-ui/public/r/dropdown-menu.json. Intended job: A focused list of actions anchored to a trigger.. Bind to explicit existing command handlers; verify disabled/pending/failed states, keyboard activation and that repeated clicks cannot duplicate writes. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/dropdown-menu.json
- Preview: https://ui.teamofsilicons.com/dropdown-menu
- Dependencies: @radix-ui/react-dropdown-menu, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Copy button

Integrate Copy button from components/silicon-ui/public/r/copy-button.json. Intended job: Copy a value with immediate confirmation.. Bind to explicit existing command handlers; verify disabled/pending/failed states, keyboard activation and that repeated clicks cannot duplicate writes. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/copy-button.json
- Preview: https://ui.teamofsilicons.com/copy-button
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Drawer

Integrate Drawer from components/silicon-ui/public/r/drawer.json. Intended job: A temporary side surface for focused work.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/drawer.json
- Preview: https://ui.teamofsilicons.com/drawer
- Dependencies: @radix-ui/react-dialog, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Avatar

Integrate Avatar from components/silicon-ui/public/r/avatar.json. Intended job: A compact identity marker for people and accounts.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/avatar.json
- Preview: https://ui.teamofsilicons.com/avatar
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Input

Integrate Input from components/silicon-ui/public/r/input.json. Intended job: A single line field with clear labels and useful states.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/input.json
- Preview: https://ui.teamofsilicons.com/input
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Textarea

Integrate Textarea from components/silicon-ui/public/r/textarea.json. Intended job: A multiline field for notes, descriptions, and longer text.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/textarea.json
- Preview: https://ui.teamofsilicons.com/textarea
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Select

Integrate Select from components/silicon-ui/public/r/select.json. Intended job: A compact choice field with a keyboard friendly menu.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/select.json
- Preview: https://ui.teamofsilicons.com/select
- Dependencies: @radix-ui/react-select, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Combobox

Integrate Combobox from components/silicon-ui/public/r/combobox.json. Intended job: Search and select from a list without leaving the field.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/combobox.json
- Preview: https://ui.teamofsilicons.com/combobox
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Checkbox

Integrate Checkbox from components/silicon-ui/public/r/checkbox.json. Intended job: A binary choice with a precise, legible state.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/checkbox.json
- Preview: https://ui.teamofsilicons.com/checkbox
- Dependencies: @radix-ui/react-checkbox, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Switch

Integrate Switch from components/silicon-ui/public/r/switch.json. Intended job: A tactile toggle for settings that take effect immediately.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/switch.json
- Preview: https://ui.teamofsilicons.com/switch
- Dependencies: @radix-ui/react-switch, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Multi-select

Integrate Multi-select from components/silicon-ui/public/r/multi-select.json. Intended job: Select several values while keeping the field readable.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/multi-select.json
- Preview: https://ui.teamofsilicons.com/multi-select
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Number field

Integrate Number field from components/silicon-ui/public/r/number-field.json. Intended job: Enter a bounded number with clear increment controls.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/number-field.json
- Preview: https://ui.teamofsilicons.com/number-field
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Password field

Integrate Password field from components/silicon-ui/public/r/password-field.json. Intended job: Capture sensitive text with a visible reveal control.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/password-field.json
- Preview: https://ui.teamofsilicons.com/password-field
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Search field

Integrate Search field from components/silicon-ui/public/r/search-field.json. Intended job: A recognizable search entry point with clear affordances.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/search-field.json
- Preview: https://ui.teamofsilicons.com/search-field
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Tag input

Integrate Tag input from components/silicon-ui/public/r/tag-input.json. Intended job: Turn short text values into removable tags.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/tag-input.json
- Preview: https://ui.teamofsilicons.com/tag-input
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## File dropzone

Integrate File dropzone from components/silicon-ui/public/r/file-dropzone.json. Intended job: A generous target for dropping one or more files.. Verify drag/drop and keyboard file selection against the host's file type and size limits. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/file-dropzone.json
- Preview: https://ui.teamofsilicons.com/file-dropzone
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Radio group

Integrate Radio group from components/silicon-ui/public/r/radio-group.json. Intended job: Choose one option from a visible set.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/radio-group.json
- Preview: https://ui.teamofsilicons.com/radio-group
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Segmented control

Integrate Segmented control from components/silicon-ui/public/r/segmented-control.json. Intended job: Switch between a small set of related views.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/segmented-control.json
- Preview: https://ui.teamofsilicons.com/segmented-control
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Calendar

Integrate Calendar from components/silicon-ui/public/r/calendar.json. Intended job: Browse dates in a clear, compact month view.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/calendar.json
- Preview: https://ui.teamofsilicons.com/calendar
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Date picker

Integrate Date picker from components/silicon-ui/public/r/date-picker.json. Intended job: Choose a date without losing context.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/date-picker.json
- Preview: https://ui.teamofsilicons.com/date-picker
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/calendar.json

## Time picker

Integrate Time picker from components/silicon-ui/public/r/time-picker.json. Intended job: Choose a time with sensible keyboard behavior.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/time-picker.json
- Preview: https://ui.teamofsilicons.com/time-picker
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Accordion

Integrate Accordion from components/silicon-ui/public/r/accordion.json. Intended job: Progressively reveal supporting information in place.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/accordion.json
- Preview: https://ui.teamofsilicons.com/accordion
- Dependencies: @radix-ui/react-accordion, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Dialog

Integrate Dialog from components/silicon-ui/public/r/dialog.json. Intended job: A focused surface for decisions that need attention.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/dialog.json
- Preview: https://ui.teamofsilicons.com/dialog
- Dependencies: @radix-ui/react-dialog, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Popover

Integrate Popover from components/silicon-ui/public/r/popover.json. Intended job: A small anchored surface for contextual information.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/popover.json
- Preview: https://ui.teamofsilicons.com/popover
- Dependencies: @radix-ui/react-popover

## Tooltip

Integrate Tooltip from components/silicon-ui/public/r/tooltip.json. Intended job: Short supporting text for unfamiliar controls.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/tooltip.json
- Preview: https://ui.teamofsilicons.com/tooltip
- Dependencies: @radix-ui/react-tooltip, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Tabs

Integrate Tabs from components/silicon-ui/public/r/tabs.json. Intended job: Switch between related content in the same context.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/tabs.json
- Preview: https://ui.teamofsilicons.com/tabs
- Dependencies: @radix-ui/react-tabs, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Expandable card

Integrate Expandable card from components/silicon-ui/public/r/expandable-card.json. Intended job: Give a dense card more room when requested.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/expandable-card.json
- Preview: https://ui.teamofsilicons.com/expandable-card
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Breadcrumb

Integrate Breadcrumb from components/silicon-ui/public/r/breadcrumb.json. Intended job: Show where a page sits in a hierarchy.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/breadcrumb.json
- Preview: https://ui.teamofsilicons.com/breadcrumb
- Dependencies: @radix-ui/react-dropdown-menu, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/dropdown-menu.json

## Nav list

Integrate Nav list from components/silicon-ui/public/r/nav-list.json. Intended job: A sidebar's list of destinations, with sections, the current page and locked rows that say why.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/nav-list.json
- Preview: https://ui.teamofsilicons.com/nav-list
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/badge.json

## App shell

Integrate App shell from components/silicon-ui/public/r/app-shell.json. Intended job: An app's frame: a full-height sidebar you can resize in steps beside a page box that scrolls on its own, a ⌘K command palette, and a menu sheet on phones.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/app-shell.json
- Preview: https://ui.teamofsilicons.com/app-shell
- Dependencies: lucide-react, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/bottom-sheet.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/command-palette.json, https://ui.teamofsilicons.com/r/dialog.json

## Page bar

Integrate Page bar from components/silicon-ui/public/r/page-bar.json. Intended job: The bar at the top of a page: a link to its parent, the title and the page's actions, pinned as it scrolls.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/page-bar.json
- Preview: https://ui.teamofsilicons.com/page-bar
- Dependencies: https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/breadcrumb.json

## Alert

Integrate Alert from components/silicon-ui/public/r/alert.json. Intended job: A persistent message that helps people recover or continue.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/alert.json
- Preview: https://ui.teamofsilicons.com/alert
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Toast

Integrate Toast from components/silicon-ui/public/r/toast.json. Intended job: Brief confirmation for a completed background action.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/toast.json
- Preview: https://ui.teamofsilicons.com/toast
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Progress

Integrate Progress from components/silicon-ui/public/r/progress.json. Intended job: Show how much of a known task is complete.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/progress.json
- Preview: https://ui.teamofsilicons.com/progress
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Skeleton

Integrate Skeleton from components/silicon-ui/public/r/skeleton.json. Intended job: Reserve space while content is still loading.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/skeleton.json
- Preview: https://ui.teamofsilicons.com/skeleton
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Badge

Integrate Badge from components/silicon-ui/public/r/badge.json. Intended job: A small label for status, category, or metadata.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/badge.json
- Preview: https://ui.teamofsilicons.com/badge
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Chip

Integrate Chip from components/silicon-ui/public/r/chip.json. Intended job: A small tinted label with an icon, in eight tones and four sizes: a status, a type, an app, or a filter you press.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/chip.json
- Preview: https://ui.teamofsilicons.com/chip
- Dependencies: https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## List row

Integrate List row from components/silicon-ui/public/r/list-row.json. Intended job: A two-line row you pick one of, as in a mail inbox: chips and an age, then the message, with selected and unread states.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/list-row.json
- Preview: https://ui.teamofsilicons.com/list-row
- Dependencies: No declared external dependency beyond host React and foundation

## Card

Integrate Card from components/silicon-ui/public/r/card.json. Intended job: A contained group of related content and actions.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/card.json
- Preview: https://ui.teamofsilicons.com/card
- Dependencies: @radix-ui/react-dialog, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Metric card

Integrate Metric card from components/silicon-ui/public/r/metric-card.json. Intended job: A compact summary for a number that needs context.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/metric-card.json
- Preview: https://ui.teamofsilicons.com/metric-card
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/animated-counter.json

## Empty state

Integrate Empty state from components/silicon-ui/public/r/empty-state.json. Intended job: A useful next step when there is nothing to show yet.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/empty-state.json
- Preview: https://ui.teamofsilicons.com/empty-state
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Tree view

Integrate Tree view from components/silicon-ui/public/r/tree-view.json. Intended job: Navigate nested folders and structured content.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/tree-view.json
- Preview: https://ui.teamofsilicons.com/tree-view
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Pagination

Integrate Pagination from components/silicon-ui/public/r/pagination.json. Intended job: Move through a long collection with clear bounds.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/pagination.json
- Preview: https://ui.teamofsilicons.com/pagination
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Filter toolbar

Integrate Filter toolbar from components/silicon-ui/public/r/filter-toolbar.json. Intended job: Every field of a collection as a chip that opens its values, with Clear at the end.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/filter-toolbar.json
- Preview: https://ui.teamofsilicons.com/filter-toolbar
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/chip.json, https://ui.teamofsilicons.com/r/button.json

## Sortable data table

Integrate Sortable data table from components/silicon-ui/public/r/sortable-data-table.json. Intended job: Compare structured records with sortable columns.. Verify stable sorting, pagination and filter semantics against the actual query contract. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/sortable-data-table.json
- Preview: https://ui.teamofsilicons.com/sortable-data-table
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Sparkline

Integrate Sparkline from components/silicon-ui/public/r/sparkline.json. Intended job: Show a compact trend beside a value.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/sparkline.json
- Preview: https://ui.teamofsilicons.com/sparkline
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Gauge

Integrate Gauge from components/silicon-ui/public/r/gauge.json. Intended job: Show a value against a known range.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/gauge.json
- Preview: https://ui.teamofsilicons.com/gauge
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Code block

Integrate Code block from components/silicon-ui/public/r/code-block.json. Intended job: Present code with legible hierarchy and copy access.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/code-block.json
- Preview: https://ui.teamofsilicons.com/code-block
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/copy-button.json

## Hold to confirm

Integrate Hold to confirm from components/silicon-ui/public/r/hold-to-confirm.json. Intended job: Confirm a destructive action by holding, not tapping.. Treat confirmation as UX only; use the existing server-side authorization and idempotency boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/hold-to-confirm.json
- Preview: https://ui.teamofsilicons.com/hold-to-confirm
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Slider

Integrate Slider from components/silicon-ui/public/r/slider.json. Intended job: Pick a value or a range on a track that follows your finger.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/slider.json
- Preview: https://ui.teamofsilicons.com/slider
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Inline edit

Integrate Inline edit from components/silicon-ui/public/r/inline-edit.json. Intended job: Rename in place: the text becomes a field without moving.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/inline-edit.json
- Preview: https://ui.teamofsilicons.com/inline-edit
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Expanding search

Integrate Expanding search from components/silicon-ui/public/r/expanding-search.json. Intended job: An icon that morphs into a search field with results beneath it.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/expanding-search.json
- Preview: https://ui.teamofsilicons.com/expanding-search
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Password strength

Integrate Password strength from components/silicon-ui/public/r/password-strength.json. Intended job: Show how strong a new password is while it is typed.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/password-strength.json
- Preview: https://ui.teamofsilicons.com/password-strength
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Bottom sheet

Integrate Bottom sheet from components/silicon-ui/public/r/bottom-sheet.json. Intended job: A sheet that rests at a peek or full height and follows your finger.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/bottom-sheet.json
- Preview: https://ui.teamofsilicons.com/bottom-sheet
- Dependencies: @radix-ui/react-dialog, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Hover card

Integrate Hover card from components/silicon-ui/public/r/hover-card.json. Intended job: Preview a person or link on hover or focus without leaving the page.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/hover-card.json
- Preview: https://ui.teamofsilicons.com/hover-card
- Dependencies: @radix-ui/react-popover, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Resizable panels

Integrate Resizable panels from components/silicon-ui/public/r/resizable-panels.json. Intended job: Trade space between panes by dragging the divider between them.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/resizable-panels.json
- Preview: https://ui.teamofsilicons.com/resizable-panels
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Usage meter

Integrate Usage meter from components/silicon-ui/public/r/usage-meter.json. Intended job: Show what fills an allowance and how close it is to the limit.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/usage-meter.json
- Preview: https://ui.teamofsilicons.com/usage-meter
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Carousel

Integrate Carousel from components/silicon-ui/public/r/carousel.json. Intended job: Browse a row of slides by dragging, flicking, or arrowing through them.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/carousel.json
- Preview: https://ui.teamofsilicons.com/carousel
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Bar chart

Integrate Bar chart from components/silicon-ui/public/r/bar-chart.json. Intended job: Compare one measure across days and scrub any bar for its value.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/bar-chart.json
- Preview: https://ui.teamofsilicons.com/bar-chart
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Activity heatmap

Integrate Activity heatmap from components/silicon-ui/public/r/activity-heatmap.json. Intended job: See a year of activity at a glance, one square per day.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/activity-heatmap.json
- Preview: https://ui.teamofsilicons.com/activity-heatmap
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Timeline

Integrate Timeline from components/silicon-ui/public/r/timeline.json. Intended job: Follow what happened, newest first, grouped by day.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/timeline.json
- Preview: https://ui.teamofsilicons.com/timeline
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Stepper

Integrate Stepper from components/silicon-ui/public/r/stepper.json. Intended job: Show where a person is in a multi-step flow and what is done.. Derive status from actual application events; announce updates appropriately, avoid false success and test interrupted or failed operations. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/stepper.json
- Preview: https://ui.teamofsilicons.com/stepper
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Signature pad

Integrate Signature pad from components/silicon-ui/public/r/signature-pad.json. Intended job: Smooth ink that thins with speed, with undo, replay, and PNG or SVG export.. Capture only a draft signature representation; do not imply identity, legal acceptance or authorization without the existing consent and receipt flow. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/signature-pad.json
- Preview: https://ui.teamofsilicons.com/signature-pad
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Date range picker

Integrate Date range picker from components/silicon-ui/public/r/date-range-picker.json. Intended job: A range picker that grows from its trigger into two months with presets and a stretching range highlight.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/date-range-picker.json
- Preview: https://ui.teamofsilicons.com/date-range-picker
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Color picker

Integrate Color picker from components/silicon-ui/public/r/color-picker.json. Intended job: A swatch that grows into a picker with format morphing, eyedropper, saved swatches, and contrast readout.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/color-picker.json
- Preview: https://ui.teamofsilicons.com/color-picker
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/text-morph.json

## Line chart

Integrate Line chart from components/silicon-ui/public/r/line-chart.json. Intended job: A multi-series line chart with a gliding crosshair, legend toggles, and paths that morph between ranges.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/line-chart.json
- Preview: https://ui.teamofsilicons.com/line-chart
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Donut chart

Integrate Donut chart from components/silicon-ui/public/r/donut-chart.json. Intended job: A donut whose arcs morph between datasets, with the active value rolling into the center.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/donut-chart.json
- Preview: https://ui.teamofsilicons.com/donut-chart
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Brush chart

Integrate Brush chart from components/silicon-ui/public/r/brush-chart.json. Intended job: A dense time series with an overview strip: drag a window to zoom, resize it by its handles, and read events in place.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/brush-chart.json
- Preview: https://ui.teamofsilicons.com/brush-chart
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Treemap

Integrate Treemap from components/silicon-ui/public/r/treemap.json. Intended job: A squarified treemap: click to drill and the tiles grow to fill the view, with a breadcrumb back and metrics that morph every tile.. Bind only authoritative scoped data; preserve units, timestamps and missing/unknown values; check responsive layout, accessible table/text fallback and empty/error cases. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/treemap.json
- Preview: https://ui.teamofsilicons.com/treemap
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Phone input

Integrate Phone input from components/silicon-ui/public/r/phone-input.json. Intended job: A phone field with a country picker, formatting as you type, and E.164 output.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/phone-input.json
- Preview: https://ui.teamofsilicons.com/phone-input
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Money input

Integrate Money input from components/silicon-ui/public/r/money-input.json. Intended job: A currency field with live grouping, stable width, rolling digits, and minor-unit output.. Keep monetary calculations in the host's integer-minor-unit domain; verify locale formatting and round-trip values. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/money-input.json
- Preview: https://ui.teamofsilicons.com/money-input
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Shortcut recorder

Integrate Shortcut recorder from components/silicon-ui/public/r/shortcut-recorder.json. Intended job: Record key combinations into key caps, with conflict warnings, Kbd, and a searchable cheatsheet.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/shortcut-recorder.json
- Preview: https://ui.teamofsilicons.com/shortcut-recorder
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Mention input

Integrate Mention input from components/silicon-ui/public/r/mention-input.json. Intended job: A textarea with @people and #channel mentions that act as single tokens, with suggestions at the caret.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/mention-input.json
- Preview: https://ui.teamofsilicons.com/mention-input
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Rich text editor

Integrate Rich text editor from components/silicon-ui/public/r/rich-text-editor.json. Intended job: A lightweight editor with markdown shortcuts, a floating toolbar, a slash menu, and HTML and markdown output.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/rich-text-editor.json
- Preview: https://ui.teamofsilicons.com/rich-text-editor
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Billing toggle

Integrate Billing toggle from components/silicon-ui/public/r/billing-toggle.json. Intended job: A monthly and yearly switch with a savings badge and prices that roll to the new amount.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/billing-toggle.json
- Preview: https://ui.teamofsilicons.com/billing-toggle
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/animated-counter.json

## Scroll area

Integrate Scroll area from components/silicon-ui/public/r/scroll-area.json. Intended job: A native scroll container with thin overlay scrollbars and edge fades that appear only when content overflows.. Preserve focus, Escape, keyboard navigation, responsive containment, empty/loading/error states and existing routes; never expose unauthorized records. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/scroll-area.json
- Preview: https://ui.teamofsilicons.com/scroll-area
- Dependencies: No declared external dependency beyond host React and foundation

## Radio cards

Integrate Radio cards from components/silicon-ui/public/r/radio-cards.json. Intended job: Selectable option cards with a sliding selection ring, price and description slots, and radio keyboard behavior.. Use typed controlled values, existing validation and safe defaults; test invalid, empty, disabled and keyboard-only interactions. Keep business validation authoritative outside the component. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/radio-cards.json
- Preview: https://ui.teamofsilicons.com/radio-cards
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Sign up form

Integrate Sign up form from components/silicon-ui/public/r/signup-form.json. Intended job: An account creation flow with field validation, password strength, and a clear completion state.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/signup-form.json
- Preview: https://ui.teamofsilicons.com/signup-form
- Dependencies: @radix-ui/react-checkbox, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/checkbox.json, https://ui.teamofsilicons.com/r/input.json, https://ui.teamofsilicons.com/r/password-field.json

## Logo marquee

Integrate Logo marquee from components/silicon-ui/public/r/logo-marquee.json. Intended job: A quiet, continuously moving row of brand marks with a pause control.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/logo-marquee.json
- Preview: https://ui.teamofsilicons.com/logo-marquee
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json

## Plan comparison

Integrate Plan comparison from components/silicon-ui/public/r/plan-comparison.json. Intended job: Compare meaningful differences between plans and billing periods.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/plan-comparison.json
- Preview: https://ui.teamofsilicons.com/plan-comparison
- Dependencies: @radix-ui/react-switch, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/segmented-control.json, https://ui.teamofsilicons.com/r/switch.json

## Command palette

Integrate Command palette from components/silicon-ui/public/r/command-palette.json. Intended job: A complete keyboard driven action surface with search, grouped results, and shortcuts.. Filter commands by existing authorization and ensure keyboard search cannot reveal protected routes. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/command-palette.json
- Preview: https://ui.teamofsilicons.com/command-palette
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Notification center

Integrate Notification center from components/silicon-ui/public/r/notification-center.json. Intended job: A home for updates with read state, grouped information, and animated disclosure.. Bind to actual event records; distinguish read status from provider delivery and avoid fabricated notifications. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/notification-center.json
- Preview: https://ui.teamofsilicons.com/notification-center
- Dependencies: @radix-ui/react-popover, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/avatar.json

## File upload

Integrate File upload from components/silicon-ui/public/r/file-upload.json. Intended job: A complete file selection flow with constraints, progress, and error feedback.. Use existing scoped upload validation and limits; do not send a file before the user authorizes the action. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/file-upload.json
- Preview: https://ui.teamofsilicons.com/file-upload
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## OTP input

Integrate OTP input from components/silicon-ui/public/r/otp-input.json. Intended job: A six digit verification flow with paste support and keyboard navigation.. Connect only to existing server-owned challenge verification, expiry and retry limits; never validate identity locally. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/otp-input.json
- Preview: https://ui.teamofsilicons.com/otp-input
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Changelog feed

Integrate Changelog feed from components/silicon-ui/public/r/changelog-feed.json. Intended job: Release notes you can filter, open in place, and scroll through month by month.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/changelog-feed.json
- Preview: https://ui.teamofsilicons.com/changelog-feed
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/copy-button.json

## Sign in

Integrate Sign in from components/silicon-ui/public/r/sign-in.json. Intended job: A sign in card that morphs from email to a six digit code to your account.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/sign-in.json
- Preview: https://ui.teamofsilicons.com/sign-in
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/avatar.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/input.json, https://ui.teamofsilicons.com/r/otp-input.json

## Page header

Integrate Page header from components/silicon-ui/public/r/page-header.json. Intended job: A project page header that folds into a compact bar as you scroll, with tabs whose counts roll.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/page-header.json
- Preview: https://ui.teamofsilicons.com/page-header
- Dependencies: @radix-ui/react-dropdown-menu, @radix-ui/react-tabs, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/animated-counter.json, https://ui.teamofsilicons.com/r/avatar.json, https://ui.teamofsilicons.com/r/avatar-group.json, https://ui.teamofsilicons.com/r/badge.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/progress.json

## Empty states

Integrate Empty states from components/silicon-ui/public/r/empty-states.json. Intended job: Four empty states in one illustration whose shapes morph between scenes as you switch tabs.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/empty-states.json
- Preview: https://ui.teamofsilicons.com/empty-states
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json

## Centered login

Integrate Centered login from components/silicon-ui/public/r/login-centered.json. Intended job: A passkey-first login card on a quiet ring backdrop that morphs through email and code.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/login-centered.json
- Preview: https://ui.teamofsilicons.com/login-centered
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/input.json, https://ui.teamofsilicons.com/r/otp-input.json

## Site header

Integrate Site header from components/silicon-ui/public/r/site-header.json. Intended job: A sticky website header that turns solid on scroll, with a gliding active link, mega menu panels, and a mobile sheet.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/site-header.json
- Preview: https://ui.teamofsilicons.com/site-header
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/segmented-control.json

## Site footer

Integrate Site footer from components/silicon-ui/public/r/site-footer.json. Intended job: A website footer with link columns and newsletter, a minimal layout, and a large fading Silicon mark.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/site-footer.json
- Preview: https://ui.teamofsilicons.com/site-footer
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/segmented-control.json

## Hero section

Integrate Hero section from components/silicon-ui/public/r/hero-section.json. Intended job: Three full screen SaaS heroes: a live dashboard rising from the bottom edge over a drifting mesh, a workflow graph that routes sample events node by node, and editorial type over a mesh gradient.. Choose the smallest suitable hero variant, replace all sample media and data, and preserve reduced-motion and fast initial rendering. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/hero-section.json
- Preview: https://ui.teamofsilicons.com/hero-section
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/avatar.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/copy-button.json, https://ui.teamofsilicons.com/r/line-chart.json, https://ui.teamofsilicons.com/r/segmented-control.json, https://ui.teamofsilicons.com/r/sparkline.json

## FAQ section

Integrate FAQ section from components/silicon-ui/public/r/faq-section.json. Intended job: FAQs as an accordion, a topic rail, or a searchable list that highlights matches.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/faq-section.json
- Preview: https://ui.teamofsilicons.com/faq-section
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/search-field.json, https://ui.teamofsilicons.com/r/segmented-control.json

## Contact section

Integrate Contact section from components/silicon-ui/public/r/contact-section.json. Intended job: A validated contact form that morphs into a confirmation, support channels, and office cards with local times.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/contact-section.json
- Preview: https://ui.teamofsilicons.com/contact-section
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/avatar.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/copy-button.json, https://ui.teamofsilicons.com/r/input.json, https://ui.teamofsilicons.com/r/segmented-control.json, https://ui.teamofsilicons.com/r/textarea.json

## Blog grid

Integrate Blog grid from components/silicon-ui/public/r/blog-grid.json. Intended job: A blog index with a featured post, category filter, post cards, pagination and an in-place reader.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/blog-grid.json
- Preview: https://ui.teamofsilicons.com/blog-grid
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Comparison table

Integrate Comparison table from components/silicon-ui/public/r/comparison-table.json. Intended job: An us versus them table with a sticky header, a highlighted column, and a stacked phone view.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/comparison-table.json
- Preview: https://ui.teamofsilicons.com/comparison-table
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json

## Stats band

Integrate Stats band from components/silicon-ui/public/r/stats-band.json. Intended job: Headline numbers that count up in view, each with a tiny visual that proves it and a context line on hover, plain or in a hairline grid.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/stats-band.json
- Preview: https://ui.teamofsilicons.com/stats-band
- Dependencies: motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/segmented-control.json

## CTA section

Integrate CTA section from components/silicon-ui/public/r/cta-section.json. Intended job: A call to action as a centered closing section, a split beside a setup card that completes itself, or a dismissible banner.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/cta-section.json
- Preview: https://ui.teamofsilicons.com/cta-section
- Dependencies: lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/button.json, https://ui.teamofsilicons.com/r/segmented-control.json

## Newsletter signup

Integrate Newsletter signup from components/silicon-ui/public/r/newsletter-signup.json. Intended job: An email signup framed by a stack of past issues; subscribing drops the next issue, addressed to you, onto the front.. Reuse the host's design tokens and real business flow; replace demo copy, fake data, media and destinations. Verify responsive layouts and real interaction paths; retain existing auth and provider boundaries. Review files[].content, target paths, direct and transitive dependencies, React 19 compatibility and CSS foundation before copying. Reuse the host's architecture; do not run unreviewed install scripts or overwrite existing files. Verify typecheck, relevant interaction checks, keyboard accessibility and reduced motion. Retain licenses/silicon-ui-LICENSE.txt and review third-party notices and assets. Source package only; not production-qualified.

- Source: https://github.com/teamofsilicons/silicon-ui/blob/397146334e7fda5c38fd20c9f9e23811352aea1d/public/r/newsletter-signup.json
- Preview: https://ui.teamofsilicons.com/newsletter-signup
- Dependencies: @radix-ui/react-switch, lucide-react, motion, https://ui.teamofsilicons.com/r/silicon-motion-tokens.json, https://ui.teamofsilicons.com/r/animated-counter.json, https://ui.teamofsilicons.com/r/segmented-control.json, https://ui.teamofsilicons.com/r/switch.json
