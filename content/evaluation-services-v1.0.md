---
title: "Independent AI Evaluation Services"
version: "1.0"
date: 2026-12-21
source: "GradTensor Independent AI Evaluation Services v1.0.pdf, one-pager (pages 1 to 3)"
note: "The detailed version is the source document's Detailed version tab, exported as public/downloads/GradTensor-Evaluation-Services-v1.3.pdf. The one-pager's Contact block and footer line are replaced by the site's call to action and footer. On 21 December 2026 the page gained the regulatory context, a Helps you meet column, CERT-In audit readiness, AI evaluation engineering, the Trialmark name and a sixth independence commitment. The detailed version 1.1 PDF, exported on 21 December 2026, includes them; the one-pager tab of the source document does not yet. On 25 December 2026 the services were reordered by the stages of an AI system’s life, each led by the problem it answers, and Failure Diagnosis was added; the detailed version 1.2 PDF, exported the same day, includes this, and the one-pager tab still does not. On 25 December 2026 the page was made general: the RBI and CERT-In context, which RBI expectations each service helps meet, and CERT-In audit readiness moved into a section for organisations in India, as in the detailed version 1.3 PDF. On 26 December 2026 the page became a quick view of cards: the introduction moved into the page header, and the services, CERT-In audit readiness and AI evaluation engineering moved, with their words kept, into src/lib/evaluation-offer.ts, each with its own page; this file keeps the background."
---

## Why this matters now

AI systems now answer customers, route work and support decisions that affect people and money. A demo or a vendor’s claim shows what a system can do on a good day. It does not show how it behaves on your data, with your users, after the next update. Customers, auditors and regulators increasingly ask for that evidence, and few organisations can produce it.

## Who it is for

- Teams putting an AI system into production, who need to know it is ready
- Organisations choosing between AI vendors or models
- AI vendors who need independent evidence for their customers’ review
- Regulated organisations whose risk, audit or compliance teams must validate the AI they build or buy
- Any organisation running AI where a wrong answer is costly

## For organisations in India

Indian regulators now expect evidence, not assurances, that AI systems work.

- **RBI Guidance on Regulatory Principles for Model Risk Management, 2026 (3 December 2026).** Regulated entities must independently validate the models they use, including models bought from third parties. Where a vendor restricts access to a model’s internals, alternative validation methods are allowed, but independent validation is still required.
- **RBI Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026 (10 December 2026).** Entities are expected to maintain independent review and assurance over their AI systems across the AI lifecycle.
- **CERT-In AI Security Auditing Guidelines, version 1.0 (4 November 2026).** AI systems developed, deployed or used in India are risk-tiered, and systems from Tier 2 upward need an independent audit by a CERT-In empanelled auditing organisation.

For banks, NBFCs, asset reconstruction companies and the AI vendors that sell to them, our services help meet these expectations, and each service's page says which. We also help organisations prepare for a CERT-In AI security audit, though we do not perform the audit itself.

## How we evaluate

- We start from the exact claim being made, for which use and on which data
- We agree the pass mark and what would block a launch before any testing begins
- We test the system as deployed, on data it has never seen, including hostile inputs
- We check any automated grading against human judgment before trusting its scores
- We report margins of error, not just a single number
- We retest every new version against the same fixed baseline

Our evaluations run on [Trialmark](https://github.com/peshwar9/trialmark), our open-source evaluation framework, inside your environment. Because it is open source, you and your auditors can see exactly how every test was run.

## Our independence commitments

- We take no referral fees, commissions or reseller margins from AI vendors
- We do not sell our own AI products to an institution while evaluating a vendor’s system for it
- Every report states who paid for it and what access we had
- Findings are not edited by the party being evaluated, which may add its response separately
- Our reports are independent technical evidence. They are not a certification or a regulatory approval, and accountability for the system stays with the institution that uses it
- We never independently evaluate a system we helped build or test as part of an evaluation engineering engagement
