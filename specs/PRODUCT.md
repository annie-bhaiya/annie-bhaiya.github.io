# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Technical evaluators, engineering leaders, and founders reviewing architectural decisions, full-stack development, and systems engineering craft.
- Prospective venture partners, fellows, and early collaborators evaluating civic technology and document security initiatives.
- Early testers and prospective users of DocYard examining product validity and privacy architecture.

## Product Purpose

`divyansh.live` is the personal engineering portfolio and notebook of Divyansh Jain. Its purpose is to present an unvarnished, high-signal technical record of active product building (DocYard), past startup initiatives (with honest post-mortems), and production-grade engineering case studies. Success means establishing technical credibility through authentic evidence, clear systems thinking, and direct communication rather than credentials or buzzwords.

## Positioning

A product-first founder and systems engineer notebook. It establishes DocYard—an on-device, AES-256 encrypted civic document vault for India's 20M+ competitive exam candidates—as a mission-critical utility, backed by concise, evidence-driven case studies across decentralized policy vaults, automated incident triage, and escrow smart contracts.

## Operating Context

- Static personal web presence (`https://divyansh.live`), mobile-first and fully readable with JavaScript disabled.
- Centered 60ch reading measure designed for comfortable technical comprehension.
- Zero analytics, zero third-party trackers, zero marketing cookies.
- Hosted statically on GitHub Pages with automated GitHub Actions CI/CD.

## Capabilities and Constraints

- **Scope:** 13 static pre-rendered routes across Home (`/`), Work (`/work`, `/work/docyard`, `/work/resolvepay`, `/work/agentkey`, `/work/aegis-9`), Ventures (`/ventures`, `/ventures/highlift-pages`, `/ventures/chehra`, `/ventures/rutwa`), Now (`/now`), Colophon (`/colophon`), and Custom 404 (`/404`).
- **Role Constraint:** Divyansh Jain's role is strictly **CEO, DocYard**. Do not use "Co-founder" or "CTO".
- **Contact Constraint:** Sole public contact email is **`divyansh@docyard.live`** (interactive copy button with accessible polite live region and mailto fallback).
- **Evidence Format:** Concise executive summaries paired with high-level architecture diagrams, authentic interface captures, and direct links to public GitHub repositories.
- **Privacy Boundary:** DocYard proprietary algorithms (such as internal math, sliding window hyperparameters, and raw heuristic constants) are protected and omitted; discussions focus on privacy guarantees, offline-first execution, and exam compliance.
- **Personal Imagery:** Authentic portrait and field photography (`/public/images/me`) embedded with responsive aspect ratios, captions, and lazy loading.

## Brand Commitments

- **Tone & Voice:** Unvarnished, factual, concise, and intellectually honest. No corporate fluff, animated status indicators, or decorative 3D.
- **Visual identity** uses warm paper (#F4F1E7), ink (#151512) and lime (#B5FA28) with a dark theme. Keep the real portrait recognizable under its halftone screen.
- **Typography** pairs Anton with Instrument Serif Italic. Use Archivo for prose and controls, Caveat for handwritten labels and IBM Plex Mono for metadata.
- **Social Profiles:** Direct links to verified profiles on GitHub, LinkedIn, X, Instagram, YouTube, and Telegram.

## Evidence on Hand

- **Authentic DocYard Captures:** Interface captures located in `public/images/` (`documents-1440.png`, `health-restored-1440.png`, `applications-1440.png`, `editor-desktop.png`, `lock-1440.png`).
- **Verified Public GitHub Repositories:**
  - `annie-bhaiya/docyard-website`
  - `annie-bhaiya/rp` (ResolvePay dispute & escrow protocol)
  - `annie-bhaiya/agentkey-policy-proxy` (AgentKey ERC-4337 AI agent session-key vault)
  - `annie-bhaiya/midnight-ghost` (Aegis-9 causal triage system)
  - `annie-bhaiya/highlift` (HighLift Pages repository)
- **Venture Post-Mortems:** Factual records of HighLift Pages (2026), chehra.ai (2024), and rutwa.in (prior).

## Product Principles

1. **Product Precedes Credentials:** Lead with the product being built and the problems it solves; academic and biographical details serve as context, not the headline.
2. **Substance Over Noise:** Provide concise, high-signal executive summaries and real architecture over vague summaries or decorative elements.
3. **Radical Transparency:** Post-mortems explain explicit root causes, failure modes, and lessons learned without deflection or corporate spin.
4. **Privacy & Offline First:** Respect visitor attention and privacy by shipping zero tracking, no third-party CDNs, and fully static HTML.

## Accessibility & Inclusion

- Keyboard navigability with 2px accent focus outlines and visible offsets.
- Minimum 44×44px interactive touch targets across all buttons and links.
- WCAG AA contrast compliance across both light (Warm Paper) and dark (Carbon Ink) modes.
- Screen-reader accessible feedback via `aria-live="polite"` regions for clipboard actions.
- Semantic HTML throughout with skip-to-content navigation.
