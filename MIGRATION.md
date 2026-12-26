# Restore your tool stack

Snapshot: **2026-12-26**

Public recovery manifest for the TSUGI-oriented skill stack. It distinguishes verified restoration, connected plugins, blocked and optional items; it is not an executable installer or a live account inventory.

[Download the structured migration manifest](migration.json) · [Browse the full catalog](INDEX.md)

## Restore in this order

1. Keep a private export of custom skills, plus exact public source revisions; never publish credentials or private skill bodies.
2. Reconnect the verified official plugins in the destination workspace after reviewing permissions.
3. Restore the personal skills from the private export or review the pinned source paths; validate compatibility.
4. Use the optional recommendations only for the project task that needs them. Never run catalog commands as a batch or bypass safety/approval requirements.
5. Confirm installation by checking Skills/Plugins and actual available capabilities. Recheck public releases and tool availability.

## Restored

Resource | Kind | Restore method | Notes
---|---|---|---
[ponytail](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills/ponytail) · `c01848810e99` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[thermo-nuclear-code-quality-review](https://github.com/cursor/plugins/tree/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/cursor-team-kit/skills/thermo-nuclear-code-quality-review) · `3f7f415a493a` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[unslop](https://github.com/heydamir/unslop/tree/7b01aa91a3f0074dadc00d6d4b3d098ab12dcbfd/skills/unslop) · `7b01aa91a3f0` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/05005b894a4aea3a95158811623df70d3e7ce00d/.claude/skills/ui-ux-pro-max) · `05005b894a4a` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[emil-design-eng](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/emil-design-eng) · `82d613b20ae1` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better/tree/9aa32c09fcc396e1bbcab01ab43eb25a7434f12d/skills/make-interfaces-feel-better) · `9aa32c09fcc3` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[uizze-ui](https://github.com/uizze/uizze/tree/9295123326b889c968b5bea4913b99aef78cdc19/skills/uizze-ui) · `9295123326b8` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) · `18e8440f8e9e` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[liquid-glass](https://github.com/bilalgursen/liquid-glass/tree/2107a389cc0afecacc98e94c3ebb935123eea4d9/skills/liquid-glass) · `2107a389cc0a` | Personal skill | Restore the saved skill ZIP privately into ChatGPT Skills, or review and import this pinned upstream path. | Public upstream equivalent, not the former private adaptation. Some unsupported frontmatter was normalized. No external hooks or setup scripts were enabled.
[poteto-mode](https://github.com/cursor/plugins/tree/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/pstack) · `3f7f415a493a` | Personal skill | Restore the portable adaptation from a private skill export. The linked upstream documents are reference material. | Portable adaptation of all 24 principles and core playbooks; not the complete Cursor plugin; no vendor model routing or executable hooks.
[text-animations](https://kenisbuilding.com/resources#text-animations-md) | Personal skill | Open Ken’s resource and use Copy skill. Save or import the skill file privately. | Author invites personal copying; original private ken-prefixed adaptations were not recovered. Public index does not republish the skill body.
[ux-principles](https://kenisbuilding.com/resources#ux-principles-md) | Personal skill | Open Ken’s resource and use Copy skill. Save or import the skill file privately. | Author invites personal copying; original private ken-prefixed adaptations were not recovered. Public index does not republish the skill body.
[Playwright CLI skill](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) · `49f948faa925` | Personal skill | Restore the private skill ZIP or pinned upstream path; provision browser runtime separately. | Restore the pinned skill ZIP; use the bundled wrapper on an authorized browser target when Node/npm and browser binaries are available. Prefer task-scoped profiles; do not copy credentials or signed-in profiles. Hosted browser access remains independent.
[21st](https://github.com/21st-dev/skill/tree/f52b22843b9554c2629f29b1effee5f635ebe8db/skills/21st) · `f52b22843b95` | Personal skill | Import the reviewed core skill privately; inspect pinned upstream and preserve privacy safeguards. | Official core skill adapted for local/private design references and explicit authorization. Does not connect the account or include optional publish/design-sync/video packs.

## Connected

Resource | Kind | Restore method | Notes
---|---|---|---
[GitHub](https://chatgpt.com/plugins/plugin_connector_1p_1a69035c238881919c4190932b2df699) | ChatGPT plugin | Open the official listing in the target workspace, connect it and approve the permissions you actually need. | Official plugin availability and version can vary. Connection must be confirmed again in a new workspace.
[Context7](https://chatgpt.com/plugins/plugin_asdk_app_69ef18c674308191a2f952431f91ea61) | ChatGPT plugin | Open the official listing in the target workspace, connect it and approve the permissions you actually need. | Official plugin availability and version can vary. Connection must be confirmed again in a new workspace.
[TinyFish](https://chatgpt.com/plugins/plugin_asdk_app_695325bae7348191b58ae9349a963d22) | ChatGPT plugin | Open the official listing in the target workspace, connect it and approve the permissions you actually need. | Official plugin availability and version can vary. Connection must be confirmed again in a new workspace.
[OpenArt](https://chatgpt.com/plugins/plugin_asdk_app_6a42dbbe74c081918a592a0aad65ca26) | ChatGPT plugin | Open the official listing in the target workspace, connect it and approve the permissions you actually need. | Official plugin availability and version can vary. Connection must be confirmed again in a new workspace.
[Impeccable](https://chatgpt.com/plugins/plugins_6a5028ae047081918e3dfde753112690) | ChatGPT plugin | Open the official listing in the target workspace, connect it and approve the permissions you actually need. | Official plugin availability and version can vary. Connection must be confirmed again in a new workspace.

## Original missing

Resource | Kind | Restore method | Notes
---|---|---|---
[finish-roadmap](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.
[maintain-ui-cohesion](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.
[implement-from-github-references](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.
[resolve-project-issues](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.
[ken-design-toolkit](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.
[ken-authorized-site-reference](https://github.com/G1NYU/skill-index/blob/main/catalog.json) | Private adaptation | Restore from the original private skill backup. If unavailable, reconstruct with the maintainer’s approval from documented project requirements. | Only the original name and summary were published.

## Upstream equivalent

Resource | Kind | Restore method | Notes
---|---|---|---
[ken-text-animations](https://kenisbuilding.com/resources) | Private adaptation | Use the restored text-animations skill or recover the original private export if exact behavior matters. | The exact original personal adaptation is not present in the index.
[ken-ux-principles](https://kenisbuilding.com/resources) | Private adaptation | Use the restored ux-principles skill or recover the original private export if exact behavior matters. | The exact original personal adaptation is not present in the index.

## Blocked

Resource | Kind | Restore method | Notes
---|---|---|---
[Hallmark](https://github.com/Nutlope/hallmark) | Personal skill | Check for an independently reviewed official ChatGPT listing in the target workspace. | Raw skill import failed the workspace safety check. No official ChatGPT listing verified; do not bypass the block.
[Impeccable raw skill](https://github.com/pbakaus/impeccable) | Personal skill | Use the official reviewed Impeccable ChatGPT plugin when available. | Raw upstream import failed the safety check; official plugin connection succeeded separately.

## Needs compatibility review

Resource | Kind | Restore method | Notes
---|---|---|---
[Taste](https://github.com/Leonxlnx/taste-skill) | Personal skill | Inspect the supported package and its hook/configuration requirements before a separate install. | Upstream has automatic hook configuration and a large asset package; not restored.
[pstack full plugin](https://github.com/cursor/plugins/tree/main/pstack) | Codex plugin | Use portable Poteto mode here. For another supported harness, review the official setup and authorization requirements. | Full Cursor-specific automation and model routing were not installed.

## Recommended / not installed

Resource | Kind | Restore method | Notes
---|---|---|---
[design-styles](https://kenisbuilding.com/resources#design-styles-md) | Optional resource | Review the official source; connect or install only when needed. | Optional reference; not installed. Use for explicit redesigns or new website concepts, not a blanket TSUGI redesign.
[unslop-writing](https://kenisbuilding.com/resources#unslop-writing-md) | Optional resource | Review the official source; connect or install only when needed. | Optional; not installed. The upstream includes an optional document metadata-cleaning script; never run it automatically or alter attribution without permission.
[Agentation](https://www.agentation.com/install) | Optional resource | npm install agentation -D | Optional dev-only toolbar. PolyForm Shield license is restricted; review the license before use or redistribution. Do not bundle in TSUGI’s shipped app.
[DialKit](https://www.dialkit.dev/agent) | Optional resource | npm install dialkit | Optional MIT-licensed dev experiment; do not change production dependencies just to restore skills.
[Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) | Optional resource | Review the official source; connect or install only when needed. | Reference collection rather than an agent skill. Preserve third-party asset and branding rights.
[60fps](https://60fps.design) | Optional resource | Review the official source; connect or install only when needed. | Inspiration only. Use original TSUGI components and artwork.
[Microsoft WinDbg skill](https://github.com/microsoft/win-dev-skills) | Optional resource | codex plugin marketplace add microsoft/win-dev-skills<br>codex plugin add windbg@win-dev-skills | Recommended for native mpv or Rust shell failures. Local Windows Codex environment required; not proof of actual Windows behavior from cloud Linux.
[Microsoft WinApp CLI skill](https://github.com/microsoft/win-dev-skills) | Optional resource | codex plugin marketplace add microsoft/win-dev-skills<br>codex plugin add winappcli@win-dev-skills | Optional public-preview tooling. Preserve the existing TSUGI installer, update identity and CI; no MSIX migration or signing change without an explicit decision.
[Chrome DevTools MCP for WebView2](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/devtools-mcp-server) | Optional resource | codex mcp add chrome-devtools -- npx -y chrome-devtools-mcp@latest --no-usage-statistics --no-performance-crux | Recommended local Codex capability; review and pin the package version before installation. Follow Microsoft’s WebView2 attach instructions with a disposable dev profile; never expose remote debugging on the production or personal profile. Does not inspect native mpv.
[Trail of Bits Rust Review](https://github.com/trailofbits/skills/tree/main/plugins/rust-review) | Optional resource | codex plugin marketplace add trailofbits/skills<br>codex plugin add rust-review@trailofbits | Recommended reference for Rust/mpv and WebView2 IPC. Some upstream workflows depend on specific agent integrations; verify the installed harness before relying on them.
[Vercel React Best Practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | Optional resource | npx skills add vercel-labs/agent-skills --skill react-best-practices | Recommended for TSUGI’s renderer; use applicable React rules only, not Next.js/server-rendering advice that does not match the desktop architecture.
[Knip MCP](https://knip.dev/reference/integrations) | Optional resource | npx @knip/mcp | Optional dev-only MCP; configure dynamic imports and bridge entry points so valid renderer code is not marked unused. Never auto-fix without review.
[Codex Security](https://github.com/openai/codex-security/blob/main/docs/agent-workflows.md) | Optional resource | Review the official source; connect or install only when needed. | Official optional Codex plugin when available in the active workspace. Verify plan/access and repository scope; security findings need actual validation.
[cargo-deny](https://github.com/EmbarkStudios/cargo-deny) | Optional resource | cargo install --locked cargo-deny | Optional CLI; configure deny.toml for TSUGI’s actual license policy and supported Windows build targets before running cargo deny check. Do not update dependencies blindly.
[Superpowers](https://chatgpt.com/plugins/plugins~Plugin_60aea7460bd4819199fd97a9553a5e12) | Optional resource | Review the official source; connect or install only when needed. | Recommended optional plugin. Use for complex features, not as mandatory process overhead on every tiny Ponytail fix. Recheck availability in the destination workspace.
[Mobbin](https://chatgpt.com/plugins/plugin_asdk_app_69fdb9081018819193707354f21b366e) | Optional resource | Review the official source; connect or install only when needed. | Optional discovery and inspiration; requires a paid Mobbin plan. No production copying of third-party brand/assets.
[Semgrep](https://chatgpt.com/plugins/plugin_asdk_app_6aee327d76f481918497c9cc2e76986b) | Optional resource | Review the official source; connect or install only when needed. | Optional for release reviews; organization/MCP access and repo onboarding required. Review credit use and code-sharing scope before enabling.
[Figma](https://chatgpt.com/plugins/plugin_connector_68df038e0ba48191908c8434991bbac2) | Optional resource | Review the official source; connect or install only when needed. | Optional, not a replacement for actual TSUGI renderer testing. MCP access limits depend on plan.
[PostHog](https://chatgpt.com/plugins/plugin_asdk_app_699caef2d680819188727b0ddbb349dd) | Optional resource | Review the official source; connect or install only when needed. | Defer until deliberately designing consent and telemetry. Exclude media titles/URLs, history and credentials; disable unnecessary replay/autocapture and do not assume it captures native Rust crashes.
[Playwright Test & Codegen](https://playwright.dev/docs/codegen-intro) | Optional resource | Use the official documentation; enable only in the environment where needed. | Use TSUGI’s existing Playwright setup; run npx playwright test or npx playwright codegen <local-test-url> from the project. Do not initialize a second test suite. Browser tests cannot prove native WebView2/mpv behavior.
[Playwright MCP](https://github.com/microsoft/playwright-mcp) | Optional resource | Use the official documentation; enable only in the environment where needed. | Optional alternative to the CLI. Review and pin the package version before enabling. For local Codex only, the upstream setup pattern is codex mcp add playwright -- npx -y @playwright/mcp@latest --isolated. Keep browser profiles, secrets and executable code private; no automatic enablement.
[Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | Optional resource | Use the official documentation; enable only in the environment where needed. | Use npx playwright show-trace trace.zip on an authorized local trace. Traces may contain URLs, DOM, requests and private data; do not publish or send to an external decoder without reviewing them.

## Setup required

Resource | Kind | Restore method | Notes
---|---|---|---
[21st.dev](https://mcp.21st.dev/docs/connect) | Reference library / optional CLI and MCP | Use the public catalog; for a compatible local Codex client, follow official 21st plugin or CLI setup and sign in. | Public browsing works; no verified ChatGPT marketplace listing or authenticated local 21st CLI/MCP. The core personal skill is restored separately. Do not share source, private screenshots or API keys.

## In use

Resource | Kind | Restore method | Notes
---|---|---|---
[TSUGI visual QA runner](https://github.com/G1NYU/TSUGI/blob/683df7321b19089687b728770d0f39e09cfc6f68/docs/tsugi-visual-qa-loop.md) | Project tool | Use the TSUGI repository’s visual QA guide and runner on the current source checkout. | Implemented in source; focused Chromium checks passed. Native Windows acceptance is separate.

## Ginyu’s Workflow

The practical TSUGI toolkit, from design references to implementation, renderer QA and code review. Statuses reflect the restoration snapshot, not an automatic installation. On-demand tools and setup requirements are grouped separately.

[Open the one-click collection](https://g1nyu.github.io/skill-index/#ginyus-workflow)


### 01 Design & reference

Tool | Status | What to use it for
---|---|---
[Impeccable](https://chatgpt.com/plugins/plugins_6a5028ae047081918e3dfde753112690) | Connected | Audit the actual screen, set a clear visual direction, then polish with restraint.
[21st](https://github.com/21st-dev/skill/tree/f52b22843b9554c2629f29b1effee5f635ebe8db/skills/21st) | Restored | Find real interface patterns and component references; adapt to TSUGI rather than paste blindly.
[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/05005b894a4aea3a95158811623df70d3e7ce00d/.claude/skills/ui-ux-pro-max) | Restored | Choose layout, typography, color and accessible UI patterns from an existing design system.
[uizze-ui](https://github.com/uizze/uizze/tree/9295123326b889c968b5bea4913b99aef78cdc19/skills/uizze-ui) | Restored | Research real app examples, interaction patterns, fonts and icons.
[ux-principles](https://kenisbuilding.com/resources#ux-principles-md) | Restored | Review affordances, motion, feedback and hierarchy using concrete UX principles.

### 02 Build & simplify

Tool | Status | What to use it for
---|---|---
[ponytail](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills/ponytail) | Restored | Make the smallest complete change; avoid architecture and dependency churn.
[poteto-mode](https://github.com/cursor/plugins/tree/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/pstack) | Restored | Plan from the actual data model, reproduce bugs, implement and verify.
[Context7](https://chatgpt.com/plugins/plugin_asdk_app_69ef18c674308191a2f952431f91ea61) | Connected | Read current library and framework documentation before changing integrations.
[liquid-glass](https://github.com/bilalgursen/liquid-glass/tree/2107a389cc0afecacc98e94c3ebb935123eea4d9/skills/liquid-glass) | Restored | Use the real glass UI implementation when TSUGI needs refraction; retain its existing visual language.

### 03 Visual QA & polish

Tool | Status | What to use it for
---|---|---
[Playwright CLI skill](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) | Restored | Drive the real renderer and take repeatable captures; inspect layouts at desktop and compact sizes.
[TSUGI visual QA runner](https://github.com/G1NYU/TSUGI/blob/683df7321b19089687b728770d0f39e09cfc6f68/docs/tsugi-visual-qa-loop.md) | In use | Run focused UI checks and capture screenshots through TSUGI’s project-owned harness.
[unslop](https://github.com/heydamir/unslop/tree/7b01aa91a3f0074dadc00d6d4b3d098ab12dcbfd/skills/unslop) | Restored | Remove generic or distracting AI UI details without replacing TSUGI’s identity.
[emil-design-eng](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/emil-design-eng) | Restored | Refine micro-interactions, animation, transitions and component behavior.
[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better/tree/9aa32c09fcc396e1bbcab01ab43eb25a7434f12d/skills/make-interfaces-feel-better) | Restored | Polish small spacing, typography, surface and feedback defects.
[text-animations](https://kenisbuilding.com/resources#text-animations-md) | Restored | Use meaningful and restrained text motion when the interface calls for it.

### 04 Review & ship

Tool | Status | What to use it for
---|---|---
[web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) | Restored | Review keyboard access, contrast, responsive behavior and UI code against interface guidelines.
[thermo-nuclear-code-quality-review](https://github.com/cursor/plugins/tree/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/cursor-team-kit/skills/thermo-nuclear-code-quality-review) | Restored | Catch oversized files, tangled logic and fragile abstractions before shipping.
[GitHub](https://chatgpt.com/plugins/plugin_connector_1p_1a69035c238881919c4190932b2df699) | Connected | Inspect changes and CI, keep source history and verified release artifacts aligned.

### 05 On demand & setup

Tool | Status | What to use it for
---|---|---
[TinyFish](https://chatgpt.com/plugins/plugin_asdk_app_695325bae7348191b58ae9349a963d22) | Connected | Use for authorized website QA and research outside the local renderer.
[OpenArt](https://chatgpt.com/plugins/plugin_asdk_app_6a42dbbe74c081918a592a0aad65ca26) | Connected | Use when original artwork or visual media is needed, not as a substitute for real UI testing.
[21st.dev](https://mcp.21st.dev/docs/connect) | Setup required | Browse the public reference library; connect authenticated component search/CLI/MCP only when needed.
[Playwright Test & Codegen](https://playwright.dev/docs/codegen-intro) | Recommended / not installed | Optional local browser test setup and recorded flow drafting, separate from the installed skill.
[Playwright MCP](https://github.com/microsoft/playwright-mcp) | Recommended / not installed | Optional structured browser control for a compatible local agent.
[Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | Recommended / not installed | Optional local trace inspection for failing browser tests.
[Microsoft WinDbg skill](https://github.com/microsoft/win-dev-skills) | Recommended / not installed | Recommended for genuine native Windows crash and debugging work, not renderer screenshot checks.
[Chrome DevTools MCP for WebView2](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/devtools-mcp-server) | Recommended / not installed | Recommended for WebView2-specific inspection on an authorized local Windows setup.
