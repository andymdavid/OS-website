---
title: When not to automate a business process
slug: when-not-to-automate-a-business-process
description: Assess a proposed business process automation, identify what needs fixing and decide where human judgement should remain.
cardSummary: Decide when to pause a proposed automation and what evidence could change the decision.
intro: A useful automation proposal needs a clear boundary. When a source is uncertain or a decision needs discretion, the next step may be to repair the process or narrow the work.
date: 2026-12-07
readTime: 8 min read
tags: AI, Operations, Business Knowledge
author: Lara
cluster: Choosing what to automate
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

## Start with the proposed action

Pause an automatic commitment when nobody can confirm the information behind it or authorise the decision. Some of the surrounding work may still be suitable for automation. Speed won't resolve uncertain information or confer authority.

Write down what would trigger the proposed automation, what it would produce, what action would follow and who would be affected. Then consider a missing input or a case outside the usual rules. The answer may be to repair a source, defer the change, retain a human decision or proceed with a narrower task.

If you don't yet know how the work happens, [map the business process](/writing/how-to-map-a-business-process-before-automation/) first. If you're still comparing candidates, [where custom AI systems create margin first](/writing/where-custom-ai-systems-create-margin-first/) helps with that earlier choice. Here the decision concerns one proposed change.

## Trace the proposal through an exception

Consider a hypothetical proposal to read incoming service requests and automatically promise completion dates. Two invented cases expose different reasons to pause it.

In the first, the system can read the service requested but has no confirmed current capacity update. It could produce a date from the last available schedule, committing the team before anyone has agreed that capacity is available. If nobody catches a wrong promise, the team may need to renegotiate it with the customer and rearrange other work.

Ask the scheduling owner which record should be authoritative, who updates it and how someone can tell whether it's current. Ask the person handling requests what happens when that update is late. The federal [Rapid Process Transformation Handbook](https://s3.amazonaws.com/digitalgov/static/rpt-rapid-process-transformation-handbook-final-08-12-2021.pdf) recommends involving staff and process experts in understanding work and its inputs and outputs. Written for federal programmes, its guidance can be adapted to a small team's records.

In the second case, a request requires a commitment that would displace another customer's work. Assume the team has no standing rule authorising that trade-off. Even a current schedule cannot give the proposed system authority to make it. Someone responsible for the commitments needs to decide whether to accept the change and on what terms.

## Separate a repair from a decision boundary

For the missing capacity update, pause automatic promises while the scheduling owner investigates the source. Can an owner maintain an authoritative record, and can the proposed workflow identify a missing or stale update before making a commitment? [Getting business knowledge ready for an AI workflow](/writing/getting-business-knowledge-ready-for-ai/) can help with the source question.

Reassess when there is evidence that the source is maintained in practice and that the workflow can recognise unavailable information. Agree what happens then, such as holding the request for a person. If no owner can maintain the source, or there is no dependable way to recognise a missing update, defer the automatic promise. A confident-looking date would leave the uncertainty unresolved.

The discretionary request needs a different boundary. Under these assumptions, a named person should make the commitment and weigh the competing obligations. A bounded supporting task could assemble the request and relevant schedule, or prepare a draft clearly marked as unapproved. The person needs authority, context and time to change or reject it. An approval button alone doesn't guarantee a sound decision.

The voluntary [NIST AI Risk Management Framework's guidance on human and AI interaction](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/) discusses defining human roles and warns that representing complex situations in models can remove necessary context. Its [discussion of AI trustworthiness](https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/) also treats context of use as relevant to managing risks. This guidance supports examining the commitment and its consequences. It does not say every consequential decision must always be human-led.

The business could reconsider the boundary if it later defines an authorised policy for a particular class of commitments and can establish that the necessary context is available. That would be a new decision about a defined scope. Until then, [decide where human approval belongs](/writing/where-human-approval-belongs-in-an-ai-workflow/) for any supporting workflow that moves forward.

## Record the decision and the next evidence

A decision record gives the owner something specific to revisit. For the hypothetical capacity issue, it might read as follows.

- **Proposed action:** Send a completion promise when a request arrives.
- **Issue and consequence:** The current capacity update isn't confirmed. An incorrect promise may require renegotiation and changes to other work.
- **Disposition:** Pause automatic promises while the source and missing-update handling are investigated.
- **Owner and next investigation:** The scheduling owner will identify the authoritative record, its update responsibility and how a missing update is identified.
- **Revisit:** At the next scheduling review, check whether those responsibilities are working and whether the workflow can detect unavailable information. If they cannot be established, continue the deferral.

For the discretionary request, record the person responsible for the commitment and any supporting task that can proceed. Set a review date even if the answer remains no, so the owner can report whether an authorised policy and the necessary context exist for a narrower automatic action.

A simple export or template may meet the bounded need. In its practitioner guidance on [building effective agents](https://www.anthropic.com/research/building-effective-agents), Anthropic recommends starting with the simplest solution that meets the need and weighing the added complexity of agents. That's a design judgement, not evidence that a particular business will save money. Once a scope is viable, account for maintaining information and reviewing exceptions in the [automation ROI calculation](/writing/ai-automation-roi-for-smes/). If a workflow is built, [check it before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/).

## Decide what happens next

A reliable capacity record could make some automatic promises worth reconsidering. A request that displaces another customer's work may still need a person with authority to weigh the commitments. A smaller task could help that person prepare the decision.

Record the proposed action and unresolved issue, and assign an owner to obtain the missing evidence before approving the automatic commitment. If that evidence is still unavailable at the review, the reason to defer remains clear.
