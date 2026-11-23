# Selected Engineering Work Dossiers

Compiled 23 November 2026. This file documents the technical architecture, verified repositories, core invariants, and evaluation criteria for Divyansh Jain's engineering portfolio.

## Overview

| Project | Domain | Tech Stack | Verified Repository |
| --- | --- | --- | --- |
| **ResolvePay Rescue** | E-commerce dispute resolution & financial subledger | TypeScript, Next.js 15, NestJS, PostgreSQL 16 (Drizzle ORM), Zod | [`annie-bhaiya/rp`](https://github.com/annie-bhaiya/rp) |
| **AgentKey** | On-chain policy vault for AI agent spending limits | Solidity, ERC-4337, Hardhat, Next.js, Sepolia Testnet | [`annie-bhaiya/agentkey-policy-proxy`](https://github.com/annie-bhaiya/agentkey-policy-proxy) |
| **Aegis-9** | Autonomous root-cause microservice triage | Python, DuckDB, `causal-learn`, LangGraph, Azure Container Apps | [`annie-bhaiya/midnight-ghost`](https://github.com/annie-bhaiya/midnight-ghost) |
| **CircuitBreaker-AI** *(Reserve)* | Low-latency transaction firewall & simulation SDK | TypeScript, Fastify, Anvil, JSON-RPC | [`annie-bhaiya/cryptowall`](https://github.com/annie-bhaiya/cryptowall) |

---

## 1. ResolvePay Rescue

* **Headline:** Deterministic dispute resolution and append-only financial reconciliation.
* **Timeline:** November 2026
* **Repository:** https://github.com/annie-bhaiya/rp
* **Stack:** TypeScript, pnpm Monorepo, Next.js 15, NestJS, PostgreSQL 16 with Drizzle ORM, Zod, PayPal REST APIs, Azure Container Apps & Blob Storage.

### Architectural Invariants
* **Append-Only Double-Entry Subledger:** Every dispute transaction strictly enforces balanced debits and credits across dispute escrows, merchant reserves, and buyer refunds. No transaction row is ever mutated or deleted.
* **Deterministic Policy Modeling:** Encodes merchant and gateway refund policies into deterministic decision tables, eliminating manual support delays for standard delivery failures and item discrepancies.
* **Integrity Validation:** Strict schema validation with Zod across API boundaries, guaranteeing mathematical balance across ledger partitions.

---

## 2. AgentKey

* **Headline:** Non-custodial session-key policy vault enforcing deterministic spending limits for autonomous AI agents.
* **Timeline:** November 2026 (Prototyped during Devcon 8)
* **Repository:** https://github.com/annie-bhaiya/agentkey-policy-proxy
* **Stack:** Solidity, ERC-4337 (Account Abstraction), Hardhat, Node.js, Next.js live console, Sepolia Testnet.

### Architectural Invariants
* **Session-Key Policy Enforcement:** Agents sign transaction intents with ephemeral keys; a gas-paying relayer submits them on-chain. The Solidity proxy contract verifies owner-defined policies before permitting external calls.
* **Budget & Target Constraints:** Enforces native ETH spending caps per transaction (e.g. 0.005 ETH) and cumulative 24-hour rolling window limits (e.g. 0.02 ETH), combined with target contract and function selector whitelisting.
* **Prompt Injection Resilience:** If an agent's reasoning is compromised via prompt injection to call an unauthorized address, the on-chain vault rejects the transaction with `TARGET_NOT_ALLOWED` without risking vault funds.
* **Emergency Controls:** Instant owner kill switch, policy revocation, and withdrawal during pause. Comprehensive test suite checks reentrancy, replay attacks, and boundary rollovers.

---

## 3. Aegis-9 ("The Midnight Ghost in Cluster 9")

* **Headline:** Autonomous root-cause triage combining causal discovery with a budget-constrained AI agent.
* **Timeline:** September 2026
* **Repository:** https://github.com/annie-bhaiya/midnight-ghost
* **Stack:** Python, DuckDB, `causal-learn`, LangGraph, Azure Container Apps.

### Architectural Invariants
* **Causal Graph Discovery:** Uses DuckDB recursive Common Table Expressions (CTEs) to aggregate telemetry and service dependency graphs, running conditional independence tests (`causal-learn`) to distinguish true root causes from downstream symptom cascades.
* **Budget-Constrained Reasoning:** A LangGraph agent operates under strict token and query limits to triage cluster anomalies, preventing infinite reasoning loops and runaway inference expenses during system outages.

---

## 4. CircuitBreaker-AI (Reserve Project)

* **Headline:** Low-latency JSON-RPC transaction firewall and SDK.
* **Timeline:** September 2026
* **Repository:** https://github.com/annie-bhaiya/cryptowall
* **Stack:** TypeScript, Fastify, Anvil, JSON-RPC.

### Architectural Invariants
* **Pre-Execution Simulation:** Sits as an intermediary proxy between dApps/bots and the blockchain, simulating pending transactions against a local Anvil fork.
* **Automated Risk Scoring:** Intercepts unverified approve/transfer signatures and flags abnormal slippage or malicious drain patterns prior to broadcast.
