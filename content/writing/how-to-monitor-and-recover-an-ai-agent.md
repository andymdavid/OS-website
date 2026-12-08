---
title: How to monitor and recover an AI agent
slug: how-to-monitor-and-recover-an-ai-agent
description: Learn how to spot an AI agent incident, verify what happened and plan a safe route back to routine work.
intro: A useful recovery plan makes it clear what happened, who takes over and when an agent can safely resume work.
date: 2026-12-09
readTime: 8 min read
tags: AI, Operations, Business Knowledge
author: Lara
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

An agent's success message isn't enough to confirm that the intended work reached the right place. A report may be missing, a handoff unclaimed, or a write may have succeeded even though it timed out. Before repeating an action, someone needs to establish what actually happened.

Our guide to [what an AI agent needs inside a business](/writing/what-an-ai-agent-needs-to-work-inside-your-business/) covers its task, tools and boundaries. Once the agent is in routine use, the business also needs a way to spot trouble and decide who takes over.

## Decide what needs attention

Start with the outcome you expect and where it should appear. A project report might be due in a shared workspace at an agreed time. A queue item might need to reach a named reviewer. Monitoring should make a missing or late outcome visible, alongside reported errors, stalled runs, unexpected actions and handoffs nobody has accepted.

Set the alert threshold around the work. A delay that is acceptable for an overnight report may be too long for a time-sensitive customer request. Give a named owner and backup a way to receive and acknowledge alerts. Also decide how the backup will notice a problem if an alert fails or the owner is away. An unchecked dashboard won't provide that cover.

Ask the implementer what evidence is available for each run. A run identifier, relevant times, attempted action, destination and returned response can help someone follow the trail. AWS describes how [connected tracing and telemetry](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops05-bp01.html) can bring agent operations and tool calls together for investigation. The trail still needs checking against the destination because it may show an attempt without establishing the final business state.

That evidence can be sensitive. Agree which fields are needed, who can see them, how they are redacted and how long they are kept. [OpenTelemetry's guidance on handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) explains why telemetry needs deliberate collection and protection. Avoid putting full customer records or credentials into an alert simply because they are available.

## Contain the incident and establish the facts

If an incident could affect more work, the owner should pause the affected action or use the agreed cutoff where appropriate. Make sure someone has the authority and means to do that, including when the supplier is unavailable. If access itself is in question, the [agent permissions guide](/writing/how-to-check-ai-agent-permissions/) helps identify who can narrow or revoke it. Preserve enough evidence to investigate before clearing a queue or restarting a service, while keeping access to that evidence proportionate.

One incident owner should coordinate the investigation, with a backup who can take over. They need the affected task and records, the time of the attempt, the agent response and the system holding the authoritative result. They also need to know whether a later action or a person has already relied on it. The implementer can investigate a technical failure, while the business owner assesses the operational consequences.

Uncertain completion needs particular care. Consider a hypothetical agent that prepares a project status report and writes it to a shared workspace. Assume the workspace has a report location and version history the owner can inspect. The write times out, leaving the agent unable to confirm whether the report arrived. The owner checks the location and history for the relevant report and time, then checks whether anyone has already used it. Those facilities and their reliability vary by service, so the team must verify what evidence its own workspace provides.

If the destination cannot establish the state, record it as unknown and escalate to the person authorised to choose a fallback. An absent response does not prove that nothing was written. A report found in the workspace still needs checking for the intended content and version before it is treated as complete.

## Choose a recovery path

For the report write, the evidence determines the response.

| State of the action | Owner's response |
| --- | --- |
| Confirmed failure | Identify and correct the cause. Consider a retry only after checking the service's behaviour and any safeguards against duplicate writes. |
| Completion unknown | Hold repeat writes while investigating the destination. If the state remains unclear, escalate and use an authorised manual route that accounts for possible duplicates. |
| Completion verified | Avoid repeating the write. Reconcile any missing tracking or handoff and check whether downstream users have the right version. |

A manual route needs an owner too. Agree who prepares or checks the report, where they put it, how they mark it as handled and how the team will reconcile it when the agent returns. If the action could reach customers, change financial records or trigger another system, check for downstream effects before making another change. Otherwise a fallback could silently create a second record.

AWS recommends [classifying failures and recovering in stages](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentrel07.html), rather than applying the same retry to every failure. If the cause or outcome is still uncertain, keep the affected action on hold until an authorised person has a workable path.

## Resume deliberately and keep the runbook useful

The person authorised to resume should know what was affected, what was corrected and what remains uncertain. Agree a proportionate test of the correction, check affected records and handoffs, and resume within the permitted boundary. A change to the agent, its tools or the underlying process may call for the checks in [how to assess an AI workflow before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/). The decision about [where human approval belongs](/writing/where-human-approval-belongs-in-an-ai-workflow/) helps establish who can authorise consequential actions and resumption.

Record the decision, the evidence used and any work still assigned to a person. Update the incident instructions and contacts while the details are fresh, and store them somewhere the owner can reach if the agent or its usual tooling is unavailable. AWS recommends [tested, rehearsed recovery runbooks](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops07.html) and keeping operational knowledge current. Practise the fallback with the people who will use it, and revisit it when the workflow or its owners change.

## Make the next incident easier to handle

A recovery plan is useful when someone can verify the business outcome and has authority to act on what they find. The right response to an unknown result may be to hold the action until that person can choose a workable fallback.

Choose one consequential agent action and write a short incident brief naming its signal, owner and backup, verification point, fallback and authority to resume. Test it with the people who would need to act, including when the agent is unavailable.
