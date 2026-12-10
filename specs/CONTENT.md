# Portfolio content specification

Prepared 23 November 2026. This file defines copy, content selection, routes, and publication gates for divyansh.live. [DESIGN.md](DESIGN.md) defines presentation and implementation behavior.

## Sources and editorial decisions

- Strategy: Student founder editorial minimalism.
- Primary identity & role: **CEO, DocYard**. Do not use "Co-founder" or "CTO".
- Single contact email: **`divyansh@docyard.live`** only. All other email addresses are removed from user-facing copy, clipboard actions, and mailto links.
- Lead with full-stack product engineering and DocYard. AI and Web3 appear through concrete work, not competing headline buzzwords.
- Prior ventures: Factual venture logs with verified timelines and post-mortem context:
  - **HighLift Pages** (Jun 2026 – Aug 2026): Web development agency, shut down due to non-alignment of founders and an intended short-term operational scope.
  - **Chehra.AI** (2024): AI startup for prompt-based virtual influencer generation and marketplace; co-founded with Aditya Saha; closed.
  - **rutwa.in**: Apparel and T-shirt brand; closed.
- Selected engineering work backed by verified public GitHub repositories:
  - **ResolvePay Rescue**: `https://github.com/annie-bhaiya/rp`
  - **AgentKey**: `https://github.com/annie-bhaiya/agentkey-policy-proxy`
  - **Aegis-9**: `https://github.com/annie-bhaiya/midnight-ghost`
  - Reserve: **CircuitBreaker-AI**: `https://github.com/annie-bhaiya/cryptowall`
- DocYard product details sourced directly from internal product dossiers (`docyard/`):
  - Primary target audience: Government exam aspirants (JEE Main, NEET UG, CUET UG) and individuals handling sensitive civic documents in India.
  - Core features: Offline AES-256 encrypted civic vault, on-device OCR / text recognition (Google ML Kit & Windows OCR), Document Health Check for cross-document discrepancy detection, exam preset preparation (compression, watermarking, format conversion), and local PIN lock.
  - Visual evidence: Authentic screenshots in `docyard/design-applied/` (`documents-1440.png`, `health-restored-1440.png`, `applications-1440.png`, `editor-desktop.png`).
- Personal portrait: Kept in dev mode only; omitted from production builds (production uses text-first layout).
- Writing and build updates: Omitted initially until real, completed articles are ready.

## Audience and intended journey

For prospective collaborators, founding-engineer teams, and student-founder reviewers: understand what Divyansh builds, inspect real evidence, understand his decisions, and contact him directly. The homepage answers the core questions immediately; child routes and linked repositories provide the technical evidence.

## Information architecture

| Route / anchor | Purpose | Publication rule |
| --- | --- | --- |
| `/` | Hero, DocYard spotlight, venture log, selected work, personal note, contact | Active |
| `/#work` | DocYard spotlight | Primary navigation: Work |
| `/#logs` | Previous venture logs | Primary navigation: Logs |
| `/#lab` | Selected engineering work | Linked within page |
| `/now` | Dated current focus | Primary navigation: Now; updated 23 Nov 2026 |
| `/#contact` | Single email and all social profiles | Primary navigation: Contact |
| `/colophon` | Typographic scale, color tokens, and performance budgets | Active |
| `/ventures` | Complete historical venture log directory | Active |
| `/ventures/highlift-pages` | HighLift Pages post-mortem (Jun–Aug 2026) | Active |
| `/ventures/chehra` | chehra.ai post-mortem (2024 AI virtual influencer startup) | Active |
| `/ventures/rutwa` | rutwa.in post-mortem (D2C apparel brand) | Active |
| `/work` | Complete engineering case study directory | Active |
| `/work/docyard` | Flagship case study: DocYard offline vault & OCR | Active |
| `/work/resolvepay` | Case study: ResolvePay double-entry dispute subledger | Active |
| `/work/agentkey` | Case study: AgentKey ERC-4337 AI spending limit vault | Active |
| `/work/aegis-9` | Case study: Aegis-9 autonomous root-cause triage | Active |

Do not generate empty detail pages or a blank writing index. Keep drafts out of production navigation, sitemaps, and structured data.

## Homepage copy

### Header

Identity link: **Divyansh Jain** → `/`.

Navigation: **Work · Logs · Now · Contact**. Theme toggle has a descriptive accessible label ("Switch to dark theme" / "Switch to light theme").

### Hero

Name / context: **Divyansh Jain · IIT Mandi**

H1: **Building simpler ways to manage sensitive documents.**

Supporting copy:

> I'm a first-year General Engineering student at IIT Mandi and CEO of DocYard. I build full-stack software, with a focus on practical AI and privacy-first tools.

Primary action: **Explore DocYard** → `https://docyard.live`.

Secondary action: **Copy email** → copies `divyansh@docyard.live`.

Small text links: **GitHub · LinkedIn · X** using the exact URL registry below.

Context line: **Based in Mandi, India.**

### Current work — DocYard

Anchor: `work`. Heading: **Currently building DocYard**. Status: **In development**. Metadata: **CEO · 2026–present**.

> Managing sensitive documents often means juggling files, fixing formats, and checking that details match. DocYard brings an encrypted personal document vault and document utilities into one place, with local storage and offline tools at its core.

User focus: **Students preparing for competitive examinations (JEE Main, NEET UG, CUET UG) and individuals managing identity and application documents in India.**

Three concise capability lines:

- **Store and work locally:** an AES-256 encrypted vault, offline OCR, and on-device PDF/image editing.
- **Check consistency:** Document Health Check detects name, date-of-birth, and identifier discrepancies across records.
- **Prepare submissions:** exam cycle-specific checklists (JEE Main, NEET UG, CUET UG) with automated compression, resizing, and watermark workflows.

Technical context: **Python · Flet · OpenCV · Google ML Kit · Windows OCR · AES-256**.

Action: **Visit DocYard** → `https://docyard.live`.

Evidence surface: Real screenshots from `docyard/design-applied/` (e.g. `documents-1440.png`, `health-restored-1440.png`) showing the local document vault and health check in action, with a complete text fallback.

Privacy boundary note: Core document storage, OCR, and editing run entirely on-device with local encryption. External examination source links and optional web workflows require internet access.

### Venture log

Anchor: `logs`. Heading: **Previous ventures**.

> Before DocYard, I worked on a web development agency, an AI startup, and an apparel brand. Those ventures are closed.

| Venture | Period | Public description | Status | Key context / outcome |
| --- | --- | --- | --- | --- |
| HighLift Pages | Jun 2026 – Aug 2026 | Web development agency | Closed | Shut down due to founder non-alignment; planned as short-term. |
| chehra.ai | 2024 | AI virtual influencer platform | Closed | Prompt-based virtual influencer generation and marketplace. Co-founded with Aditya Saha. |
| rutwa.in | Prior | Apparel & T-shirt brand | Closed | Direct-to-consumer apparel and custom T-shirt venture. |

### Selected engineering work

Anchor: `lab`. Heading: **Selected engineering work**.

> A selection of systems I've worked on, from e-commerce dispute subledgers to autonomous agent spending policies and root-cause triage.

| Project | Homepage copy | Selected technical context | Verified repository |
| --- | --- | --- | --- |
| ResolvePay Rescue | An e-commerce dispute-resolution platform that models deterministic policy remedies and reconciles funds in an append-only double-entry subledger. | TypeScript, Next.js 15, NestJS, PostgreSQL 16 (Drizzle ORM), Zod; November 2026 | [`annie-bhaiya/rp`](https://github.com/annie-bhaiya/rp) |
| AgentKey | A non-custodial session-key policy vault exploring on-chain spending limits for autonomous AI agents using account abstraction and ephemeral session keys. | Solidity, ERC-4337, Hardhat, Next.js, Sepolia; November 2026 | [`annie-bhaiya/agentkey-policy-proxy`](https://github.com/annie-bhaiya/agentkey-policy-proxy) |
| Aegis-9 | A root-cause triage system ("The Midnight Ghost in Cluster 9") combining DuckDB recursive CTEs, causal discovery, and a budget-constrained LangGraph agent. | Python, DuckDB, `causal-learn`, LangGraph; September 2026 | [`annie-bhaiya/midnight-ghost`](https://github.com/annie-bhaiya/midnight-ghost) |

Reserve project:
- **CircuitBreaker-AI**: Low-latency JSON-RPC transaction firewall and TypeScript SDK for crypto transactions. Repository: [`annie-bhaiya/cryptowall`](https://github.com/annie-bhaiya/cryptowall).

### Writing and build notes

*Omitted for initial launch.* Published only when full, reproducible essays or dated build updates are completed.

### A little beyond the work

> I'm studying B.Tech General Engineering at IIT Mandi, with graduation expected in 2030. Away from code, I write Hindi-Urdu poetry, play the harmonium, and enjoy Hindustani classical music. Mathematics and physics shape how I approach problems.

*Personal portrait note:* Kept in development mode only; omitted from production layout until approved for production release.

### Contact

Heading: **Let's build something useful.**

> Open to collaborations, hackathons, and interesting AI or Web3 builds. If you're working on a concrete problem, send me a little context.

Visible address: **divyansh@docyard.live**.

Actions:
- **Copy email** → copies `divyansh@docyard.live`.
- **Send email** → `mailto:divyansh@docyard.live?subject=Hello%20from%20divyansh.live`.

Routing text: **For a DocYard walkthrough, email me with what you'd like to explore.**

## Complete social and identity link registry

All six social profiles must be visible as labelled links in the contact/footer area on every page. Repeat GitHub, LinkedIn, and X near the hero.

| Label | Exact URL | Placement |
| --- | --- | --- |
| GitHub | https://github.com/annie-bhaiya | Hero + shared footer |
| LinkedIn | https://linkedin.com/in/annie-bhaiya | Hero + shared footer |
| X | https://x.com/anniebhaiya | Hero + shared footer |
| Instagram | https://instagram.com/annie.bhaiya | Shared footer |
| YouTube | https://youtube.com/@annie-bhaiya | Shared footer |
| Telegram | https://t.me/anniebhaiya | Shared footer |
| Personal website | https://divyansh.live | Canonical origin; identity/home link |
| DocYard | https://docyard.live | Hero + current-work actions |

## /now copy and maintenance

Title: **Now**

Intro: **What I'm spending time on.**

Last updated: **23 November 2026**

- Building DocYard and working on document-management tools.
- Studying General Engineering at IIT Mandi.
- Exploring practical AI systems and privacy-first software through my projects.
- Staying open to focused collaborations and hackathons.
