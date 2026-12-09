---
title: Choosing AI and rules for business automation
slug: when-to-use-ai-or-rule-based-automation
description: Compare rules, AI-assisted steps and human judgement in a business workflow using the same cases and consequences.
intro: A useful automation design assigns each step a clear job, a way to check its output and an owner for decisions that matter.
date: 2026-12-10
readTime: 7 min read
tags: AI, Operations, Business Knowledge
author: Lara
cluster: Choosing what to automate
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

## Choose the work before the technology

Choose automation for the work each step must do. A rule can check a known condition, an AI step can propose an interpretation, and a person can make a decision that needs authority. The hard part is deciding how to check each result and what happens when it is wrong.

A [workflow map](/writing/how-to-map-a-business-process-before-automation/) makes that choice more concrete. It records the inputs, handoffs and exceptions the design must handle. If you are still deciding which work to tackle, start with [choosing a promising workflow](/writing/where-custom-ai-systems-create-margin-first/). An unclear process or boundary may need to be [paused or repaired first](/writing/when-not-to-automate-a-business-process/).

A rule follows an explicit instruction, such as checking whether an identifier matches a maintained record. This works when the condition and response are known, provided the inputs are accurate, the policy is current and the instruction is implemented correctly. A rule can consistently apply an outdated threshold or compare against the wrong record.

An AI-assisted step might propose an interpretation of variable text or extract a field from a document. The design must specify how to check that proposal and where missing or uncertain information goes. A document having an irregular format doesn't by itself prove AI is needed or reliable. A simpler template, conventional extraction tool or person may handle the task sufficiently well.

An agent can select among permitted actions as it works towards a goal. In its [business guide to agents](https://cdn.openai.com/business-guides-and-resources/a-business-leaders-guide-to-working-with-agents.pdf), OpenAI distinguishes predefined automation, a workflow with an AI step and agentic handling. Anthropic similarly distinguishes predefined workflow paths from agents that dynamically direct their processes in its [guide to building effective agents](https://www.anthropic.com/research/building-effective-agents). These are practitioner design categories, not proof that one approach performs better in your business. A fixed sequence can therefore include AI extraction without an agent choosing what happens next.

## A hypothetical supplier invoice workflow

In this hypothetical invoice workflow, supplier invoices arrive as PDFs. The business has a maintained supplier list, a current purchase order and a policy assigning payment approval to an authorised person. These handling choices illustrate a design, not a customer or measured outcome.

A bounded AI step could propose the supplier, purchase order reference and amount from varied invoice layouts. It should retain the source document for checking and allow a field to remain unknown. A rule could compare the proposed supplier and order identifiers with the maintained records and send missing matches for review. A person would resolve a mismatch and approve any payment under the assumed policy.

A match is a useful check, but it doesn't prove the extracted value is true. An incorrect amount can look plausible, and a valid purchase order can be attached to the wrong invoice. The person reviewing a discrepancy needs the original document and relevant purchasing record, not just a system's proposed answer.

## Compare the same cases across designs

The table compares possible handling of the same hypothetical cases. Each column describes a design, not a result from a test. In all three, the assumed payment authority remains with the authorised person. On a small screen, scroll across the table to see each design.

| Case | Rules | AI-assisted | Human |
| --- | --- | --- | --- |
| Clear invoice with matching order | Extract using supported fields and match records. Check extraction works for this format. | Propose fields and match them against records. Check the source and proposed values. | Read the invoice and match it to records. Retain the approval step. |
| Damaged or ambiguous amount | Reject an unreadable or invalid field and route it for review. A plausible wrong value may still need checking. | Allow an unknown value and route it for review. Check plausible proposals against the source too. | Inspect the source and seek a usable copy if the amount can't be established. |
| Unmatched purchase order | Route the failed match to a person. Don't create an order or approve payment automatically. | Extract a proposed reference, then route a failed match to a person. Check whether extraction caused the mismatch. | Check the invoice and purchasing record, then investigate the missing match before payment. |

The comparison makes the distribution of reading and checking work visible. A rule can flag an absent match without explaining whether the reference was extracted incorrectly or the order is missing. AI may reduce transcription, but an incorrect proposal still needs to be found and corrected. A person working without extraction assistance also needs usable records and payment authority. Compare the work through to resolution, not just the first extraction step.

## Test the boundary before choosing a build

Test ordinary cases as well as cases with ambiguity, missing information, stale records and consequential decisions. For each, agree what should happen, which record is authoritative and who can resolve a disagreement. Test the proposed design against those expectations, including what happens if a system is unavailable or sends a case to the wrong place. Use redacted or synthetic records when appropriate.

A comparison also depends on who keeps the policy and supplier and order records current. Specify what access each step needs, how errors will be noticed and how work can be recovered or corrected. The [NIST Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) offers voluntary risk guidance that includes evaluating and verifying outputs in context. It doesn't certify a workflow or set one universal pass threshold.

Compare the whole handling effort, including review, correction, maintenance and recovery. Don't assume a rule or AI approach is inherently cheaper, safer or correct. Once a design has a bounded scope, the guides to [checking a workflow before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/) and [calculating automation ROI](/writing/ai-automation-roi-for-smes/) help develop the acceptance and cost comparisons. If a design actually needs an agent to choose actions, consider [what an agent needs inside your business](/writing/what-an-ai-agent-needs-to-work-inside-your-business/) before giving it access.

## Make the next decision

Start with the simplest design that meets the task's requirements. Anthropic gives similar [practitioner advice](https://www.anthropic.com/research/building-effective-agents), though simplicity is no guarantee of savings or reliability. Add AI interpretation when it helps with real cases and the business can sustain the checking and human decisions around it.

Take a small set of representative cases from your mapped workflow and write the expected handling and decision owner beside each step. That gives you a concrete basis for comparing options and, if useful, discussing a scoped [AI automation](/ai-automation/) project.
