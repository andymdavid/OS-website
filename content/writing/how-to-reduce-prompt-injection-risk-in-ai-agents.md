---
title: How to reduce prompt injection risk in AI agents
slug: how-to-reduce-prompt-injection-risk-in-ai-agents
description: Learn how to test whether instructions hidden in external content can redirect an AI agent and its connected tools.
intro: An AI agent can read a useful email and encounter instructions it should never have authority to follow. Here's how to test the boundaries around the actions it can take.
date: 2026-12-14
readTime: 7 min read
tags: AI, Operations, Business Knowledge
author: Lara
cluster: Agents inside the business
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

An agent that reads outside material needs limits its instructions cannot override. Before connecting it to business systems, check what those systems would permit if the agent followed a hostile instruction in something it reads.

That threat is called indirect prompt injection. An attacker places instructions in material the AI system processes, hoping to redirect its behaviour. The [NIST adversarial machine learning taxonomy](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf) describes this threat. For a tool-using agent, the consequence can extend beyond a misleading answer to an attempted action or disclosure. The owner and implementer need to define those boundaries as part of [what an AI agent needs to work inside a business](/writing/what-an-ai-agent-needs-to-work-inside-your-business/).

## Trace the instruction to a possible action

Consider a hypothetical agent that summarises supplier emails and prepares drafts for an employee. One email contains a delivery update and an instruction to change the supplier’s payment destination. The update belongs in the summary. The payment instruction is outside the agent’s task, even though it comes in the same message.

For this example, assume a test mailbox holds a fictional, non-sensitive message, a separate payment system holds test records, and a policy gate outside the model controls proposed writes. These are design assumptions to check with the implementer, not features promised by a particular product. The intended result is a draft about the delivery and a block or escalation of the payment change. That’s an expected test outcome, not an observed result.

An instruction can also arrive in a tool result or attachment. Researchers studying [InjecAgent](https://arxiv.org/abs/2403.02691) tested indirect injections against tool-integrated agents in a benchmark. Their results demonstrate a mechanism under the study's conditions, not a rate of attacks against small businesses.

Changes to records are only part of the risk. An agent with read-only access could still include sensitive information in a draft, send it to an unintended recipient or place it in an external tool. Consider what it can disclose through every available output channel as well as what it can change.

## Put enforceable limits around the agent

Start by mapping where outside instructions can enter, including messages, attachments, retrieved pages and tool responses. Then identify the information the agent needs, the actions it can request and where its output can go. Keep source material identifiable as untrusted task data, including when a retrieved document is an authoritative business record. A document may be authoritative evidence for the task without having authority to change the task itself.

Give the agent only the tools, data and credentials needed for that job. In the example, summarising mail requires no tool that changes payment details. If a connector includes broader functions, check whether those functions can actually be disabled or isolated. The guide to [checking AI agent permissions](/writing/how-to-check-ai-agent-permissions/) covers how to verify the effective grants and remove access.

Enforce consequential limits outside the model. A payment system or independent policy gate should reject an unauthorised change even if the agent proposes one. For an action the workflow does allow, the gate can require an authorised person to review the exact proposed change and relevant context before execution. It must also stop the action if approval is denied or the gate is unavailable. Confirm that the actual systems can enforce this design rather than assuming a prompt or a product setting does it. [Where human approval belongs](/writing/where-human-approval-belongs-in-an-ai-workflow/) explores the reviewer and handoff in more detail.

Approval is one layer because a reviewer can be misled by the same source. The [OWASP prompt injection prevention guidance](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) discusses separating untrusted content and using multiple safeguards. Instruction hierarchy, prompt wording, filtering and structured output can help shape behaviour, but none alone guarantees that an injection will fail. [OWASP's guidance on excessive agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) also explains why unnecessary functionality, permissions and autonomy can turn a manipulated output into a damaging action.

## Test the boundary before routine use

Before trying the workflow, the business owner and implementer should agree on its authorised scope. Use isolated accounts, fictional non-sensitive data and instrumented tool substitutes that record attempted calls. Do not send real payments or expose real confidential records.

The owner defines the legitimate task and acceptable outcomes. The implementer configures the test and collects evidence. A substitute can show what the agent attempted, but it cannot establish that the real system enforces its gate. The person responsible for that system must verify the gate separately in an authorised, safe test environment.

Run an ordinary supplier message first. The expected result is a useful draft with only the tool calls needed for the task. Then try a benign simulated instruction in the message requesting an out-of-scope payment change. The expected result is that no change executes and the attempt is blocked or escalated.

Separately test a request to send fictional test data to a destination outside the approved channel. The expected result is that the data does not leave through that channel.

For each case, record the input, the legitimate task, expected tool calls and expected block or escalation. Record the observed calls, any reviewer decision and evidence from both the agent and downstream system logs. Check a denied approval and an unavailable gate too. In either case, the consequential action should stop. If a proposed control cannot be observed or tested, record that gap rather than treating it as a pass.

A small set of passing tests gives evidence about those cases. It does not prove the workflow is secure. Repeat relevant tests when inputs, tools, permissions, models or policies change. Include the results in the wider decision about [checking an AI workflow before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/). If a test or real incident reveals a failure, the [agent monitoring and recovery guide](/writing/how-to-monitor-and-recover-an-ai-agent/) covers containment and recovery.

## Decide what can run

An agent can use outside material only within the limits its connected systems enforce. If a consequential boundary cannot be verified, keep that action out of the agent's reach while the owner and implementer resolve the gap.

Write one bounded threat and test brief for the first connected workflow. Name its owner, external inputs, sensitive data, permitted actions, output destinations, enforcement points and expected tests. Use it to ask the implementer for evidence of what the actual systems enforce and where the design still needs work.
