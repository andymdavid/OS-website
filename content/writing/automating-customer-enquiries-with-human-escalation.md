---
title: Automating customer enquiries with a reliable human handoff
slug: automating-customer-enquiries-with-human-escalation
description: Design a bounded customer enquiry pilot with clear routing, staff ownership and a dependable human handoff.
intro: A useful enquiry workflow needs a clear route to a person when an answer needs judgement or the available information falls short.
date: 2026-12-03
readTime: 8 min read
tags: AI, Operations, Customer Service
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
author: Lara
cluster: Automating specific workflows
---

A customer enquiry workflow is only useful if someone can take responsibility when it cannot produce an answer staff can use. A draft still needs checking and sending. A case in a queue still needs someone to accept it, act and record the resolution.

Start with one type of enquiry and make that route work before adding channels or automatic replies. Choose repeatable work where the team can manage the consequences of an error. The guide to [selecting a first workflow to automate](/writing/where-custom-ai-systems-create-margin-first/) explains how to weigh those factors.

## Choose a small enquiry boundary

Consider a hypothetical small service business receiving email questions about its published service availability. Staff work Monday to Friday during the business's stated hours. One owner maintains the current, approved availability source and removes or corrects information when it changes. This is a designed example, not a client's results.

The pilot can use that source to prepare an answer for a staff member to review and send. It cannot send a reply on its own, change an account, issue a refund or make a promise.

Complaints, urgent matters, requests for a person and questions with missing or conflicting information go to staff. Outside staffed hours, a separately authorised standard acknowledgement may state the actual next step and published hours. It must not imply that someone is available now. Without that authorisation, the enquiry waits for staff without an automated message.

A polished draft based on outdated availability can mislead a customer. If sources disagree, staff need to settle which one has authority before relying on a draft. [Preparing business knowledge for an AI workflow](/writing/getting-business-knowledge-ready-for-ai/) covers how to establish which material is current and authorised.

## Decide when to draft and when to route

In the hypothetical pilot, a straightforward question about a listed service can produce a draft grounded in the approved availability source. The reviewer checks the source, the customer's question and the draft before sending it. If the source doesn't answer the question, the draft should show the gap rather than fill it with a plausible guess.

If the question is ambiguous or the source is missing or conflicting, route the enquiry with the uncertainty visible. Complaints and requests for a person go directly to staff without an automated answer. The queue owner remains responsible until a staff member accepts the case.

The [Zendesk escalation documentation](https://support.zendesk.com/hc/en-us/articles/8357756604186-Configuring-escalation-strategies-and-flows-for-AI-agents) illustrates how its product accounts for routing, information collection and agent availability. Routing rules need to fit the channel and the people available to handle cases.

A confident-looking answer isn't proof that it's correct. The reviewer must be able to inspect the source and reject or correct the draft. Decide separately [where human approval belongs](/writing/where-human-approval-belongs-in-an-ai-workflow/), especially when a response could create a customer commitment. Preparing a draft doesn't grant authority to send it.

## Make the handoff an owned case

Give the next person enough context to act without asking the customer to start again. Keep the original enquiry, arrival time, relevant source and its date, any draft, the reason for routing and the case status together. Include only information needed for the work.

Name a queue owner who monitors new cases and a backup for absence. A named staff member accepts each case, takes the next action and records its resolution. Use distinct statuses for queued, accepted and resolved. A queue entry confirms that the case reached a holding place. Acceptance shows that a person has taken responsibility.

Set a response window from actual staffing and workload, then alert the owner or backup when a case is overdue. 

If a case cannot be delivered to the queue, retain it in a monitored fallback and alert the responsible person. Test that fallback rather than assuming a failed transfer will be noticed. When no one is available, tell the customer only what will actually happen next and when the team is expected to return.

[AWS guidance on human review of critical decisions](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html) describes providing decision context, a review window and escalation when review does not happen. The queue roles and closure steps above are practical design choices for this pilot, not measured outcomes from that guidance.

## Protect information and test the boundary

Customer emails may contain personal information the workflow doesn't need. Minimise what is collected and sent to a provider, restrict access to case records, and check provider handling and retention before using real enquiries. 

The [OAIC guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) explains privacy considerations for organisations to which the relevant obligations apply. Assess your own circumstances rather than assuming every use has the same obligations.

Treat customer text as untrusted input. It can contain instructions intended to redirect the system rather than a normal question. [OWASP's prompt injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) explains that retrieval does not fully prevent this risk. 

Limit the system's permissions, keep sending and account changes outside the pilot, and review outputs. These measures reduce exposure, but they don't guarantee that an attack will fail.

Before using the workflow, agree on the expected treatment for each test and check the actual routing and recovery with staff. Include:

- A routine question supported by the current source, with a draft and source available for review.
- Missing, stale or conflicting information, kept visible and routed for a person to resolve.
- An urgent enquiry, a complaint, hostile text and a request to speak to a person, each routed according to the agreed rules.
- An enquiry outside staffed hours, with any separately authorised acknowledgement accurately describing the next step.
- An unavailable owner, an overdue case and a failed queue delivery, with the backup and fallback alerted.

Check that a person can accept and close the case and that no unauthorised message or account change occurs. If a handoff fails, repair it and repeat the relevant test before relying on the workflow. A model's confidence score alone cannot establish that the answer or handoff is safe to use.

## Decide whether the pilot earns its place

Compare the pilot with the current way of handling similar enquiries. Include the time spent checking drafts, waiting in the queue, correcting errors and resolving cases, along with whether staff accepted the outcomes. The [guide to calculating automation ROI](/writing/ai-automation-roi-for-smes/) sets out how to account for the full handling cost. Compare those costs with the quality of the response and whether customers' enquiries were actually resolved.

If staff cannot check answers against current information or unresolved enquiries do not reliably reach someone who can accept and resolve them, fix those gaps before expanding the pilot. [AI Automation](/ai-automation/) is an option for implementation support once the work and its limits are defined.

To define those limits, have the service lead review a representative set of real enquiries and name one eligible enquiry type, its owner and its fallback. The team can then test that pilot against its actual capacity.
