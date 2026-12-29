# Skill Index

[Browse the catalog](INDEX.md) · [Repository directory](INDEX.md#repositories) · [Structured data](catalog.json) · [Restore your tool stack](MIGRATION.md) · [Migration JSON](migration.json) · [Ginyu’s Workflow](https://g1nyu.github.io/skill-index/#ginyus-workflow)

Open **docs/index.html** directly in a browser. Press `/` to search. Choose a collection or group, open a record for details, or export the full JSON snapshot. The site works offline except for outbound links. All runtime assets are embedded. The page has no tracking, external scripts or credentials.

## Coverage (refreshed 26 December 2026)

Collection | Entries | Scope
---|---:|---
ChatGPT | 158 | 17 personal skills and 141 provider skills in the 21 December snapshot
Plugins | 46 | 37 skill providers and 9 other tool interfaces. A provider can expose multiple skills. This is not a verified list of installed apps.
Environment | 5 | Local skills in the original snapshot, excluding duplicate personal skill mounts
[Logiaweb](https://logiaweb.net/hub/library/skills) | 25 | All listing pages, including author, category, price, compatibility, related entries, destination and setup notes. 24 GitHub links and one Limora workflow.
[Magic UI](https://magicui.design/docs/components/pointer) | 78 | Pointer installation, usage, props, example variants and documentation links. The 77 other component links are navigation references only.
Extras | 16 | Three engineering tools and 13 verified public design, motion, component, creative-coding and agent-skill repositories. The additional resources are references, not installed tools.
[pstack](https://github.com/backnotprop/pstack/tree/8dc8b6a4d148e04599f0f09ea5043e7a8f87a343) | 60 | Top-level skill files from the standalone mirror. Nested fixtures excluded. See the mirror README for dependencies.
[Liquid Glass](https://liquidglass.onemorethink.dev/docs/dialog) | 23 | 21 documented React components, the full kit and one agent skill from [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass).
[Ken](https://g1nyu.github.io/skill-index/#ken) | 8 | Four first-party copy-to-file skills and four curated tools/references.
[TSUGI stack](https://g1nyu.github.io/skill-index/#tsugi-stack) | 21 | Windows-native, renderer QA, design references, security, engineering and optional ChatGPT plugin recommendations.

440 records across sources. Names may recur in different collections. GitHub links are grouped by owner and repository in the Markdown directory. Related projects are references and do not establish which version is installed.

## Ginyu’s Workflow

[Open Ginyu’s Workflow](https://g1nyu.github.io/skill-index/#ginyus-workflow) using its prominent shortcut. This cross-reference groups 26 existing catalog records into design and reference, implementation, visual QA, review, and on-demand setup. Each card shows its snapshot status and practical TSUGI use; its details link to the verified migration source. It does not duplicate records or install anything. The 14 restored personal skills, five connected plugins and the project visual QA runner are represented, with optional tooling set apart.

21st.dev is indexed as both the official core reference skill and the external catalog/CLI/MCP service. The reviewed core personal skill was restored; authenticated CLI/MCP is not connected. Public references are accessible independently. Use the [official connection guide](https://mcp.21st.dev/docs/connect) in a compatible coding client if needed; do not install both overlapping skill and plugin copies, share code unnecessarily, or store API keys in the index.

## Liquid Glass

[Open Liquid Glass](https://g1nyu.github.io/skill-index/#liquid-glass) or use the sidebar. Each component links to the demo, Markdown, registry JSON and the source file at the indexed revision. Registry URLs follow the live site. The kit and agent skill have separate commands. No Liquid Glass dependency is installed in Skill Index.

## Claude collection

[Open Claude skills](https://g1nyu.github.io/skill-index/#claude) or choose Claude in the sidebar. This cross-reference covers 97 existing records. It adds no new records to the library.

- Logiaweb lists 25 resources for Claude Code, including a Limora workflow that opens on its own site.
- Engineering covers Ponytail, the pstack package and the Cursor review skill. Treat the Cursor entry as a portable candidate. It has not been tested with Claude.
- The 60 pstack entries share the package installer. Choose the appropriate skills and dependencies when prompted.
- Nine personal entries link to related public versions. These may differ from the personal adaptations.

The optional claude object in catalog.json supplies section, note and an optional command. Terminal commands for the [Skills CLI](https://github.com/vercel-labs/skills) target Claude Code with `-a claude-code`. Run slash commands inside Claude Code. Review global flags and prerequisites first. No command runs from the page. Search, bookmarks and export use the same underlying records across collections.

## Recover your setup in a new workspace

Open **Restore setup** in the sidebar, or read [MIGRATION.md](MIGRATION.md) and export [migration.json](migration.json). The manifest records a 26 December 2026 restoration snapshot, pinned upstream sources where available, exact official marketplace links, missing original adaptations, rejected imports and optional recommendations. It is not a script and never installs anything.

- Preserve a private backup of actual personal skill files, not just names/descriptions. Keep this public index separate. Do not copy private skill bodies, secrets, account data, signed URLs or user profile exports into this repo.
- Connect the recorded official plugins with the target workspace’s approval UI. A listing is not proof of installation or access.
- Restore reviewed personal skills from the private backup or a known public upstream source. The upstream equivalents can differ from historical private adaptations.
- The TSUGI collection prioritizes native Windows diagnosis, WebView2 inspection, code/security review and appropriate renderer performance work; optional services remain uninstalled until selected.
- Ken’s collection links to the author’s copy-to-file resources, without redistributing the skill text. The two personal equivalents are recorded in the manifest.

## Source and safety notes

Summaries and link metadata are provided for discovery. Original documentation, code, images and skill instructions remain with their owners. Refer to each upstream license before reuse. No private skill bodies, account identifiers, access tokens or account activity are included. Publication will reveal the names and purposes of available tools and skills.

Commands reflect the listings or supplied installation instructions. Inspect upstream code first. Some commands affect global or home-directory settings. The page never executes installation commands. Availability, prices and compatibility can change.

## Maintaining the site

Edit catalog.json for resources and migration.json for the restoration snapshot and Ginyu’s Workflow cross-reference. Each catalog record requires name, source, group and summary. Optional fields include repo, url, links, install, usage, example, props, author, pricing, platforms, related and members. Keep source, group and name unique together. For new source collections also update the filter list in template.html.

Run `python3 build.py` with Python 3.10+ to validate the key structure and HTTPS links, then regenerate INDEX.md, MIGRATION.md and docs/index.html. Review the diff, test search and details at desktop and mobile widths, and commit both generated files. The generator does not fetch new data.

## GitHub Pages

Use **Settings → Pages → Deploy from a branch → main → /docs**. Only the standalone page and .nojekyll are served from this folder. The JSON is embedded in the page for offline access. No Actions workflow or repository secret is required.

## Interface and assets

The compact list is the default browsing view; switch to a grid using the controls next to the sort menu. The Installable collection lists records that have commands. The bookmark button saves a record in browser storage when available, with an in-memory fallback. Saved items do not sync across browsers. Export JSON always includes the original full catalog without bookmark state. Use Ctrl+K, Cmd+K or / for search and Escape to dismiss details or the mobile navigation.

The standalone build embeds the following files from assets/.

- Inter and Manrope Latin variable fonts from Fontsource under the SIL Open Font License.
- Lucide Static 1.94.0 SVG paths in icons.json with the Lucide license.

The previous illustration and GSAP library remain in the repository as archived assets, but are no longer embedded or executed. The interface uses restrained CSS state transitions that respect reduced-motion preferences.

Google Fonts and external CDNs are not contacted. The earlier Almanac font files in fonts/ are unused by this edition.
