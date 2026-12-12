---
title: How to investigate wrong AI answers from business documents
slug: how-to-investigate-wrong-ai-answers-from-business-documents
description: Trace a wrong AI answer through business documents, retrieval and citations to find the next check and owner.
cardSummary: Find where a document-backed AI answer went wrong and who should investigate.
intro: A convincing answer can still miss a crucial condition. Follow the evidence from the original question to the passages the AI actually used, then decide what needs checking.
date: 2026-12-13
readTime: 8 min read
tags: AI, Operations, Business Knowledge
author: Lara
cluster: Reliable AI and business knowledge
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

A citation alone cannot tell you why an AI answer is wrong. The answer may rely on an outdated policy, miss an exception during retrieval or ignore an exception that reached the model. Each calls for a different investigation.

Start with the claim that affects the decision. An operations owner can identify the current, authorised source that should answer it, while an implementer checks what the system searched and what the model received. The first verified break is a place to start, though more than one fault may be present.

## Start with the answer and the evidence it needed

Save the exact question, answer, time, user role and any citations in a protected place. Identify the consequential claim and ask the source owner what a current, authorised answer should say. Keep the relevant version and passage, including any exception that changes the decision. Use synthetic or authorised material for tests and restrict access to diagnostic records.

If the system provides a trace, ask the implementer for the source versions in its index, the passages returned by retrieval and the final context passed to the model. These are separate stages. A document can exist in a shared folder without its relevant passage reaching the model. [Microsoft's guidance on evaluating a retrieval-augmented system](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase) treats the grounding data sent to the model as part of the evaluation.

If the trace is unavailable, ask the integration owner or supplier for it. Until you can inspect it, the cause remains unknown. A document in a folder, or a citation to it, does not show which passage reached the model.

## Follow one policy question through the evidence

A hypothetical travel policy shows why the distinction matters. The approved current policy permits standard travel costs but excludes first-class fares. A controlled test user is authorised to read it. Asked whether all travel fares are reimbursable, the AI answers yes. The expected answer should preserve the first-class exclusion.

Call the approved version P2. In this example, the trace shows that its full passage, including the exclusion, reached the model. The answer nevertheless says all fares are reimbursable and cites P2. The citation points to a relevant document but does not support the unrestricted claim. The workflow owner and implementer should examine the answer behaviour and instructions. In this example, the evidence places the omission after retrieval.

A different trace would lead elsewhere. If retrieval returned only the general allowance, the implementer should inspect document splitting, indexing and retrieval, then check whether the exclusion was lost before the final context. If the trace shows an older policy instead of P2, the source and integration owners should check publication, indexing and version selection. Each is a possible explanation to test.

## Locate the break before choosing a repair

Compare the source owner's expected answer with the approved document and its version. Then compare that document with the indexed material, retrieved passages, final model context, answer and citations. Ask the implementer to show where each comparison is possible and where the evidence is missing.

[Microsoft's retrieval and groundedness evaluators](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators) illustrate why these checks are separate. Retrieval evaluation considers the material found for a question. Groundedness considers whether a response aligns with its supplied context. An answer can be grounded in incomplete context and still omit an important condition, so check completeness against the expected answer too.

The table helps assign the next investigation. Each possible cause is a hypothesis until the owner checks it.

| Evidence | Possible cause | Next check | Owner |
| --- | --- | --- | --- |
| Approved source is absent from the system or silent | It was not included, or no policy answers the question | Confirm authority, scope and whether an answer exists, then check inclusion | Source and integration owners |
| Index has an older version | Publication or ingestion did not update it | Compare source and indexed versions and refresh history | Source and integration owners |
| Current passage is indexed but not retrieved | Filtering, splitting or search missed it | Inspect the controlled query, filters and retrieval results | Integration owner |
| Passage was retrieved but missing from final context | Context selection or limits removed it | Compare retrieval output with what the model received | Integration owner |
| Full passage reached the model but the answer omits the exception | Answer generation or instructions may have failed | Inspect the prompt and answer behaviour, then retest | Workflow owner and implementer |
| Citation points to a passage that does not support the claim | Citation selection or synthesis may be wrong | Check the claim against the exact cited passage and trace | Workflow owner and implementer |

A source can also be current but disputed or incorrect. Resolve that with the person who owns the policy before tuning retrieval. If the approved material genuinely does not answer the question, route it to that owner and let the system say it cannot answer from the available material. [Preparing business knowledge for an AI workflow](/writing/getting-business-knowledge-ready-for-ai/) helps establish the authority and ownership needed for that decision.

## Check access and decide what remains unknown

Repeat the investigation with a controlled account that matches the affected user's role. Check what that person is allowed to see, what the integration can retrieve on their behalf and whether the answer or citation reveals restricted information. [AWS guidance on data and retrieval security](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/data-and-retrieval.html) warns that a shared retrieval identity can expose documents a requesting user cannot read, and that copies may remain after source access changes.

Protect traces and logs as carefully as the documents they contain. Don't broaden access just to make the answer work. If the user is not authorised to see the passage, the appropriate response may be to withhold it or route the question to someone authorised. For an agent with connected tools, the guide to [checking AI agent permissions](/writing/how-to-check-ai-agent-permissions/) covers the wider access boundary. If the answer forms part of an active incident, use the [agent monitoring and recovery guide](/writing/how-to-monitor-and-recover-an-ai-agent/) to contain and investigate it.

## Take the finding to the right owner

The next repair should follow the first break you can verify. A missing trace or unresolved permission leaves the cause open, and a retrieval fault can coexist with a problem in the answer. If your team cannot inspect retrieval or enforce access, [implementation support](/ai-automation/) can help make those boundaries observable.

Give the responsible owner a protected reproduction to investigate. After a change, rerun the original question and relevant exceptions under the intended user permissions, and document what was checked and what remains uncertain. That follows [NIST's guidance on measurement for the intended use](https://airc.nist.gov/airmf-resources/playbook/measure/). One repaired example does not establish a production failure rate or approve the whole workflow. It can inform the broader [workflow check before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/).
