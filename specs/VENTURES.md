# Venture Log and Post-Mortems

Prepared 23 November 2026. This document records the history, timelines, operational outcomes, and post-mortems of previous ventures prior to DocYard.

## Overview

| Venture | Timeline | Sector / Nature | Final Status | Primary Root Cause / Outcome |
| --- | --- | --- | --- | --- |
| **HighLift Pages** | Jun 2026 – Aug 2026 | Web development agency | Closed | Founder non-alignment and planned short-term operational scope. |
| **chehra.ai** | 2024 | AI virtual influencer platform | Closed | Early prototype and marketplace; closed. |
| **rutwa.in** | Prior | Direct-to-consumer apparel / T-shirts | Closed | E-commerce apparel operations wound down. |

---

## 1. HighLift Pages

* **Role:** Founder
* **Operating Period:** June 2026 – August 2026 (3 months)
* **Model:** Web design and development agency catering to modern web builds.
* **Repository:** [`annie-bhaiya/highlift`](https://github.com/annie-bhaiya/highlift)
* **Status:** Closed

### Post-Mortem

#### 1. What was attempted
HighLift Pages was conceived as a focused, fast-turnaround web agency providing customized, modern web design and technical landing pages for early-stage initiatives and small businesses.

#### 2. What shipped
Client delivery pipelines, custom front-end templates, responsive landing page architectures, and automated deployment pipelines for clients.

#### 3. Why it shut down (Root Cause)
The venture was terminated due to two distinct, deliberate factors:
1. **Founder Non-Alignment:** The founding members had divergent visions regarding long-term commitment, business direction, and service scope.
2. **Intentional Short-Term Scope:** The initiative was originally structured as an agile, short-term commercial sprint rather than an enduring venture, making closure the rational decision once alignment diverged.

#### 4. Lessons applied to DocYard
* **Product over Services:** Shifted focus from customized consulting/agency services to a single, scalable, mission-critical product (DocYard).
* **Early Alignment on Vision:** Established unified technical, executive, and product ownership before scaling development.

---

## 2. chehra.ai

* **Role:** Founder (with Aditya Saha)
* **Operating Period:** 2024
* **Model:** Generative AI platform for virtual influencer creation and commercial marketplace.
* **Status:** Closed

### Post-Mortem

#### 1. What was attempted
Chehra.ai was designed to democratize influencer marketing for small-to-medium businesses (SMBs) and creators. Traditional influencer marketing and commercial photoshoots require prohibitive budgets and logistical coordination. Chehra.ai aimed to let creators generate consistent virtual human influencers from text prompts and connect them to brands via a marketplace.

#### 2. What shipped
* Single-prompt virtual human generator prototyping facial features, hair, body styles, and synthetic personas.
* Demonstration pipelines showcasing AI-driven influencer generation.
* Prototype creator-brand marketplace design.

#### 3. Why it shut down (Root Cause)
* **Consistency & Infrastructure Costs:** Ensuring 100% photorealistic temporal and posture consistency across multi-image campaigns was cost-prohibitive with early 2024 generative models.
* **Market Readiness:** Brands were hesitant to commit marketing budgets to non-human personas before virtual influencer engagement benchmarks matured in the Indian market.

#### 4. Lessons applied to DocYard
* **Offline-First & Predictable Costs:** Prioritized local on-device processing and deterministic algorithms (OpenCV, local OCR) over high-cost cloud inference APIs.
* **Urgent, Real-World Necessity:** Addressed an immediate compliance and utility pain point (document inconsistencies in Indian exams) rather than a discretionary marketing luxury.

---

## 3. rutwa.in

* **Role:** Founder
* **Operating Period:** Prior to 2024
* **Model:** E-commerce direct-to-consumer apparel and custom T-shirt brand.
* **Status:** Closed

### Post-Mortem

#### 1. What was attempted
A consumer apparel brand producing high-quality graphic T-shirts, casual wear, and custom merchandise distributed online via `rutwa.in`.

#### 2. What shipped
Apparel designs, online storefront, supply-chain coordination with regional textile manufacturers, and order fulfillment.

#### 3. Why it shut down (Root Cause)
* **Physical Supply-Chain Overhead:** Inventory holding costs, margin compression from small-batch manufacturing, and logistics overhead distracted from high-leverage software engineering.
* **Strategic Reorientation:** Chose to exit physical retail logistics to concentrate 100% of creative and technical energy on software systems and engineering at IIT Mandi.

#### 4. Lessons applied to DocYard
* **Zero Physical Inventory:** Pure software distribution with instantaneous delivery and zero supply-chain risk.
* **Engineering-Driven Leverage:** Focused on areas where code directly drives user value and product defensibility.
