# Skill Index

[Browse the catalog](INDEX.md) · [Repository directory](INDEX.md#repositories) · [Structured data](catalog.json)

Open **docs/index.html** directly in a browser. Press `/` to search. Choose a collection or group, open a record for details, or export the full JSON snapshot. The site works offline except for outbound links. All runtime assets are embedded. The page has no tracking, external scripts or credentials.

## Coverage on 21 December 2026

Collection | Entries | Scope
---|---:|---
ChatGPT | 158 | 17 personal skills and 141 provider skills visible to this session
Plugins | 46 | 37 skill providers and 9 other tool interfaces. A provider can expose multiple skills. This is not a verified list of installed apps.
Environment | 5 | Local skills, excluding duplicate personal skill mounts
[Logiaweb](https://logiaweb.net/hub/library/skills) | 25 | All listing pages, including author, category, price, compatibility, related entries, destination and setup notes. 24 GitHub links and one Limora workflow.
[Magic UI](https://magicui.design/docs/components/pointer) | 78 | Pointer installation, usage, props, example variants and documentation links. The 77 other component links are navigation references only.
Extras | 3 | Ponytail, pstack and Thermo-Nuclear Code Quality Review
[pstack](https://github.com/backnotprop/pstack/tree/8dc8b6a4d148e04599f0f09ea5043e7a8f87a343) | 60 | Top-level skill files from the standalone mirror. Nested fixtures excluded. See the mirror README for dependencies.
[Liquid Glass](https://liquidglass.onemorethink.dev/docs/dialog) | 23 | 21 documented React components, the full kit and one agent skill from [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass).

398 records across sources. Names may recur in different collections. GitHub links are grouped by owner and repository in the Markdown directory. Related projects are references and do not establish which version is installed.

## Liquid Glass

[Open Liquid Glass](https://g1nyu.github.io/skill-index/#liquid-glass) or use the sidebar. Each component links to the demo, Markdown, registry JSON and the source file at the indexed revision. Registry URLs follow the live site. The kit and agent skill have separate commands. No Liquid Glass dependency is installed in Skill Index.

## Claude collection

[Open Claude skills](https://g1nyu.github.io/skill-index/#claude) or choose Claude in the sidebar. This cross-reference covers 97 existing records. It adds no new records to the 398-entry library.

- Logiaweb lists 25 resources for Claude Code, including a Limora workflow that opens on its own site.
- Engineering covers Ponytail, the pstack package and the Cursor review skill. Treat the Cursor entry as a portable candidate. It has not been tested with Claude.
- The 60 pstack entries share the package installer. Choose the appropriate skills and dependencies when prompted.
- Nine personal entries link to related public versions. These may differ from the personal adaptations.

The optional claude object in catalog.json supplies section, note and an optional command. Terminal commands for the [Skills CLI](https://github.com/vercel-labs/skills) target Claude Code with `-a claude-code`. Run slash commands inside Claude Code. Review global flags and prerequisites first. No command runs from the page. Search, bookmarks and export use the same underlying records across collections.

## Source and safety notes

Summaries and link metadata are provided for discovery. Original documentation, code, images and skill instructions remain with their owners. Refer to each upstream license before reuse. No private skill bodies, account identifiers, access tokens or account activity are included. Publication will reveal the names and purposes of available tools and skills.

Commands reflect the listings or supplied installation instructions. Inspect upstream code first. Some commands affect global or home-directory settings. The page never executes installation commands. Availability, prices and compatibility can change.

## Maintaining the site

Edit catalog.json. Each record requires name, source, group and summary. Optional fields include repo, url, links, install, usage, example, props, author, pricing, platforms, related and members. Keep source, group and name unique together. For new source collections also update the filter list in template.html.

Run `python3 build.py` with Python 3.10+ to validate the key structure and HTTPS links, then regenerate INDEX.md and docs/index.html. Review the diff, test search and details at desktop and mobile widths, and commit both generated files. The generator does not fetch new data.

## GitHub Pages

Use **Settings → Pages → Deploy from a branch → main → /docs**. Only the standalone page and .nojekyll are served from this folder. The JSON is embedded in the page for offline access. No Actions workflow or repository secret is required.

## Interface and assets

Switch between grid and list layouts using the controls next to the sort menu. The Installable collection lists records that have commands. The bookmark button saves a record in browser storage when available, with an in-memory fallback. Saved items do not sync across browsers. Export JSON always includes the original full catalog without bookmark state. Use Ctrl+K, Cmd+K or / for search and Escape to dismiss details or the mobile navigation.

The standalone build embeds the following files from assets/.

- Inter and Manrope Latin variable fonts from Fontsource under the SIL Open Font License.
- Lucide Static 1.94.0 SVG paths in icons.json with the Lucide license.
- [GSAP 3.15.1](https://gsap.com/standard-license/) for artwork, selection and dialog transitions. Reduced motion skips those transitions.
- An original Blender illustration in stack.webp. To regenerate it, run `blender -b -P render.py` from assets/ with Blender 4.3.2 and use `convert stack.png -quality 94 stack.webp` with ImageMagick. Rendering is optional.

Google Fonts and external CDNs are not contacted. The earlier Almanac font files in fonts/ are unused by this edition.
