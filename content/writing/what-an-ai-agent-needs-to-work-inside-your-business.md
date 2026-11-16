---
title: What an AI agent needs to work inside your business
slug: what-an-ai-agent-needs-to-work-inside-your-business
description: A practical guide to the tools, permissions, ownership and recovery an AI agent needs to handle a business task.
cardSummary: Define the access, authority and human handoff an agent needs for one business task.
intro: An AI agent needs a clear task, access to the right information and a person who can handle exceptions. The useful design starts with those boundaries.
date: 2026-11-17
readTime: 8 min read
tags: AI, Operations, Business Knowledge
author: Lara
cluster: Agents inside the business
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

## An agent needs a job and a boundary

A fixed workflow is often the better choice when the steps and rules of a business task are predictable. Consider an agent when the task requires choices between records or actions along the way, and you can enforce limits on those choices.

An assistant might answer a question or prepare a draft for a person. An agent can also select actions and use connected tools to carry out a task. These aren't fixed product categories. [Anthropic's guide to building effective agents](https://www.anthropic.com/research/building-effective-agents) distinguishes predefined workflows from agents that dynamically direct their process and tool use, while recognising that implementations can combine patterns.

Each choice the agent can make is something the business must be able to inspect and maintain. When a known trigger and date rule always lead to the same next step, an ordinary integration may be enough. If you haven't chosen a task yet, start by [finding where a custom AI system could create margin](/writing/where-custom-ai-systems-create-margin-first/).

## Give it information and tools for one task

Take a hypothetical supplier certificate renewal check. An approaching renewal date in the supplier register triggers the work. The agent can read that supplier's register entry and files in a designated certificate folder, then create an item in an internal review queue before the certificate expires.

The agent can choose which approved record to inspect and compare the supplier identity and certificate date with the register. Its review item includes references to the records it used. It cannot email a supplier, change supplier status or decide that the business is compliant. The team retains those actions under its existing procedures.

This setup assumes an accessible register, a designated folder and a queue that accepts create-only access. If the register always points to one consistent certificate and a simple date rule resolves the check, an ordinary integration and fixed rule may be sufficient. If certificates arrive in varied formats or several records could be relevant, choosing and interpreting permitted material may justify an agent, provided a person can check the result.

That choice still depends on the records. Someone must own the register and know which folder and certificate versions are authoritative. Agree how to identify outdated, missing or conflicting information and who can correct it. The guide to [getting business knowledge ready for AI](/writing/getting-business-knowledge-ready-for-ai/) covers source ownership, currency and access in more detail. Reading an unreliable register won't make it authoritative.

Supplier files are untrusted input too. A document could contain text that tries to redirect the agent rather than describe a certificate. [OWASP's prompt injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) describes how external files can influence model behaviour. Treat their contents as data, separate them from task instructions and constrain the tools available. These measures reduce risk but don't guarantee that a model will interpret every document safely.

## Set authority and a human handoff

The operations lead owns the hypothetical check and designates a reviewer with time and authority to deal with the queue. A missing, expired, conflicting or ambiguous certificate produces an item that explains the issue and identifies the source records. The reviewer can inspect them and decide what to do next. If the reviewer is unavailable, the lead needs a named substitute and a way to monitor open items.

The agent's account should have its own identity and only the access needed for the task. The connected register and folder enforce the permitted reads, and the queue enforces create-only access. A prompt can describe the rules, but it cannot prevent a connected account from using permissions it has been granted. [AWS's agent identity guidance](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec03.html) recommends distinct identities and least-privilege permissions, with activity attributable to the agent.

A reviewer needs to see the evidence, understand the decision requested and be able to change the outcome. [AWS's critical-decision guidance](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html) also recommends a decision window and escalation when a reviewer is unavailable. Review doesn't eliminate mistakes, and a queue nobody has capacity to check is not a reliable control. For actions that need a formal pause, the guide to [where human approval belongs](/writing/where-human-approval-belongs-in-an-ai-workflow/) explains how to define what approval permits.

## Make failures visible and recoverable

The owner needs enough of an operating record to reconstruct a run. Record the trigger time, task and run identifier, source identifiers and their versions or dates, tool calls and outcomes, the action proposed or completed, and any escalation reason. Record the reviewer's decision too. Choose what to retain and for how long under the organisation's privacy and retention rules.

If access fails or records conflict, the agent should stop the affected check and create an exception for review rather than fill the gap with a guess. The owner checks the queue, corrects the source or permission where appropriate and deliberately retries. Before retrying, they check whether the first attempt already created an item, especially if the connection failed after a write may have succeeded. The integration needs a way to recognise an existing item so a retry doesn't quietly create duplicates.

The owner also needs a practical pause. The agent's access should be revocable, and the team should know how to continue the check manually while a fault is investigated. Agree who watches for failed runs and unanswered exceptions, how they are notified and how the task resumes after a correction. An implementation partner can help test these boundaries against the actual systems. Our [AI automation work](/ai-automation/) can start with that operating brief.

## Choose a boundary your team can maintain

An agent is a workable choice only if the team can maintain its access, review exceptions and recover when a run fails. Those responsibilities belong in the decision alongside what the agent can do.

Write down one real task, the information and actions it needs, and the person who will handle a failure. Use that brief to decide whether a fixed workflow already meets the need before giving an agent access to your systems.
