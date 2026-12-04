---
title: How to map a business process before automation
slug: how-to-map-a-business-process-before-automation
description: Learn how to trace a real business process, check its handoffs and decide what to investigate before automating it.
cardSummary: Follow one piece of work from start to finish before deciding what to change.
intro: A useful automation starts with a clear account of how work actually happens. Here’s how to follow one process and check what you find.
date: 2026-12-05
readTime: 7 min read
tags: AI, Operations, Business
author: Lara
cluster: Choosing what to automate
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

## Start with a process you can follow

Before deciding what to automate, check how the work gets finished. A written procedure may describe the intended route while leaving out a handoff or exception that changes what happens in practice.

Choose a process with a clear beginning and end. An invoice, for example, arrives and the work finishes when it is recorded for payment. Name the people who receive it, check it, supply information and make decisions. With their permission, follow a recent case through the records they normally use.

A short table or a set of notes can be enough. The aim is an account the people involved can check, not a perfect diagram or a promise of savings. The federal [Rapid Process Transformation Handbook](https://s3.amazonaws.com/digitalgov/static/rpt-rapid-process-transformation-handbook-final-08-12-2021.pdf) recommends involving staff and process experts and mapping inputs, actions, outputs and systems. It was written for federal programmes, and a small business can adapt those questions to its own people and records.

## Follow one case from arrival to completion

A missing detail on an invoice can expose a handoff that a procedure leaves out. In this hypothetical example, a supplier invoice arrives by email without a purchase order reference. The roles and events are illustrative, not observations of a client.

In the illustrative record, the administrator checks the emailed invoice against the purchasing record and asks the purchaser for the missing order reference. The purchaser supplies it. The order shows ten items, while the invoice lists twelve; the record notes both documents and the discrepancy, rather than assuming which is right.

The administrator sends both records to an authorised person. In this hypothetical, that person confirms with the purchaser that only ten items were ordered, records a decision to query the supplier about the two extra items, and returns the case to the administrator. The supplier then sends a corrected invoice for ten items. The administrator records that invoice in the accounting system, completing this example. The cause of the discrepancy remains unknown.

For a real case, record what each person did, which version of each record they used and where the item went next. Include the trigger and the output. If you can't confirm a step or decision, leave a question in the record rather than filling the gap with a plausible assumption. That gives the people checking it something specific to resolve.

## Check the record with the people doing the work

Ask each person involved to correct the account. The administrator may know how missing details are chased, the purchaser why a reference is unavailable, and the decision owner who has authority to resolve a mismatch. Ask what happens when someone is absent, a record disagrees or the usual information never arrives.

Follow an ordinary case as well as an exception where available. Distinguish what you observed from what a participant reported, and note what remains unknown. One case can reveal a useful question, but it doesn't establish how often a variation occurs. Use redacted or synthetic records for your notes and leave out sensitive information that isn't needed to understand the work.

Before changing a wait or handoff, ask why it exists. An approval may protect a necessary decision, while another handoff may have outlived its purpose. If people rely on conflicting documents, [getting business knowledge ready for an AI workflow](/writing/getting-business-knowledge-ready-for-ai/) can help establish which source is authoritative and who may access it.

## Separate handling time from elapsed time

When reliable timestamps are available, record the elapsed time between arrival and completion separately from the time people actively spend handling the item. Waiting for information or an authorised decision can sit between those activities. Note the period observed, where the times came from and any missing evidence.

A long elapsed time alone doesn't tell you how much labour the work took or prove where the bottleneck lies. A repeated correction is also a reason to investigate its cause, not proof that a particular person or system caused it. Check more cases before treating a pattern as representative.

Once you have a defined candidate and credible assumptions, the guide to [calculating AI automation ROI](/writing/ai-automation-roi-for-smes/) can help account for costs and benefits. The invoice illustration supplies no durations, frequencies or savings for that calculation.

## Choose what happens next

In the invoice example, the unexplained difference between the order and invoice calls for investigation, not an automatic correction. Check further cases and ask the purchaser and supplier what caused the discrepancy. If they establish that a consistent, authorised rule handles the same discrepancy reliably, a bounded candidate may emerge; one hypothetical case cannot establish that pattern.

What you do with the record depends on what the people involved can establish. If the owner confirms a handoff serves no current purpose, consider removing it and checking the revised practice. If the reason for a mismatch or delay is unclear, investigate before prescribing a solution. A stable, bounded action with known inputs and an accountable owner may be a candidate for automation, although a simple rule or template may be enough.

The authors of [Business Process Management and Technology: Intelligent Automation](https://researchmgt.monash.edu/ws/portalfiles/portal/370924553/352848059_oa.pdf) distinguish discovery, analysis and redesign in the process lifecycle. Understanding current work gives you a basis for changing it, but a map alone cannot prove a return. If you're considering AI, the voluntary [NIST AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) prompts teams to consider the system's context and human oversight. Those questions help establish whether AI is appropriate and who retains a decision.

For a bounded candidate, the guide to [where custom AI systems create margin first](/writing/where-custom-ai-systems-create-margin-first/) can help compare it with other defined opportunities. [Other Stuff's AI automation service](/ai-automation/) can help scope an implementation if a need remains. A record is dependable enough to inform those choices when the people doing the work have checked it. Ask them to verify one recent case from trigger to completion.
