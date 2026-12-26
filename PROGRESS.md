# Progress · 21 December 2026

Local main branch, initial snapshot. The source of truth is catalog.json. Run python3 build.py to generate the Markdown directory and the static Pages document.

All 25 outgoing Logiaweb listing destinations returned HTTP 200. Checked the three supplied skill paths and the Pointer registry. Other navigation links were extracted, without separately testing each destination. Installation commands were not executed.

Chromium checks covered 1440, 390 and 320 pixel viewports, search, filters, provider navigation, pagination, detail views, manual clipboard fallback and JSON export. The session inventory cannot establish disabled or unexposed account plugins.

Pending publication approval. Create G1NYU/skill-index, push main, select /docs in Pages settings and verify the live site.

## Almanac redesign

Starting from 246d1ca on main, updated template.html and build.py and added local font files and licenses. The 375 records and Markdown directory are unchanged. Rebuilt docs/index.html. Checked Chromium at 13 widths from 320 to 1920 pixels, collection filtering, group and sort controls, related records and empty-state recovery. Verified offline export, pagination, detail widths, clipboard fallback and one-click copy on localhost. No deployment performed.

## Studio redesign

Base commit 0554f8b on main. Replaced the Almanac interface in template.html, embedded local assets with build.py and regenerated docs/index.html. Added grid/list views, browser-local bookmarks, quick copy, an Installable filter and responsive navigation. catalog.json and INDEX.md remain unchanged.

Development-only installs in the scratch workspace included Apple Design, Break UI, Icon Design, Make Interfaces Feel Better, GSAP Core and GSAP Performance. The repository bundles the rendered artwork, fonts, icon paths and GSAP. No account-wide installation or deployment was performed.

Verified Chromium at 16 widths from 320 to 1920 pixels. Checked the collection drawer, filters, sorting, both views, single and zero matches, saving across reload, removal, command copy on localhost, pagination, related items, provider navigation, pstack, full JSON export and 375 dialogs at 320px. Checked offline font and image loading. Remaining checks include Firefox and Safari. Publication remains pending.

## Claude collection

The published Studio baseline is a533fa8 on G1NYU/skill-index main, identical to local 73f3a74. Added an in-library Claude view at #claude, source filters and setup metadata for 97 existing records. The public UI/UX Pro Max reference brings the repository directory to 30. The original source groups and bookmark keys are unchanged.

Rebuild with python3 build.py. Tested Chromium at 320, 390, 768 and 1440 pixels. Checked the four filter totals, 97 detail views, clipboard text for Hallmark, search reset, bookmark persistence, direct navigation, mobile menu and offline reset. Installation commands were not executed. Pending approval to publish the generated docs/index.html and source changes.

## Liquid Glass collection

G1NYU/skill-index main baseline e14c04f (local 06ab075). Added 23 entries from bilalgursen/liquid-glass in one collection at #liquid-glass. Source files are pinned to eb79ea775ff7f099145a2731c4468dc756337fbf. Matched all 21 component pages against the source tree and registry files, checked the full registry and located the agent skill. Existing 375 records unchanged.

Ran python build.py and Chromium checks at 320, 390, 768 and 1440 pixels. Verified 23 detail dialogs, filters, search reset, copy, navigation, persistence and JSON export. No install commands executed. Awaiting approval to deploy the six-file change through Pages.

## TSUGI stack and migration refresh — 26 December 2026

Preserved all 398 prior catalog record keys and added 25 entries: eight Ken resources and 17 TSUGI-focused engineering, native Windows, renderer, security and optional plugin recommendations. Linked four existing Ken personal entries to their public source without claiming the original private adaptations were recovered. Added a 52-entry migration manifest and generated migration guide, distinguishing 13 verified restored personal skills, five connected plugins, six missing original adaptations, two upstream equivalents, two blocked imports, two packages needing compatibility review and 22 recommended resources not installed. The portable Poteto mode is explicitly an adaptation rather than the Cursor plugin. No private skill bodies, credentials, or account identifiers are in the public repository.

Added Ken and TSUGI stack navigation, an accessible Restore setup dialog with an offline JSON export, and updated coverage documentation. The build reproduces identical bytes for both generated Markdown guides and the static HTML. Executed the actual browser JavaScript in a DOM test covering all 423 entries, both new collections, source hashes and filtering, detail dialog, bookmarks, the 52-entry migration dialog, both JSON exports, and the existing Claude and Liquid Glass collections. Full local Chromium rendering could not run because the executable was missing and its download was unavailable; live browser checks are separate. Added official Playwright Test/codegen, CLI skill, MCP and trace viewer guidance; the CLI skill is restored, not its browser runtime. No catalog installer commands were executed or project dependencies changed.


## Ginyu’s Workflow and 21st.dev — 26 December 2026

Added the visible, deep-linkable workflow collection (26 cross-referenced catalog entries) to group the restored/connected tools, TSUGI visual QA runner and on-demand setup separately. Added four catalog records and three migration entries: 21st’s reviewed core skill (restored), 21st.dev’s authenticated integration (setup required), TSUGI’s verified source-level visual QA runner, and the official Impeccable plugin as distinct from the blocked raw import. No private files, credentials, or account details published.
