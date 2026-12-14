---
title: How to measure a process before automation
slug: how-to-measure-a-process-before-automation
description: Collect a useful baseline for a business process and compare the same measures when you test automation.
cardSummary: Build a practical record of handling time, elapsed time and outcomes before a pilot.
intro: A useful automation pilot needs a clear account of how the work performs today. Here's how to collect one and make the comparison meaningful.
date: 2026-12-15
readTime: 7 min read
tags: AI, Operations, Business
author: Lara
cluster: Choosing what to automate
thumbnail: /Hero-Background.webp
ogImage: /og-default.png
---

## Start with the whole case

A pilot can look faster simply because its measurements leave out review, corrections or cases that never reached completion. Record those parts of the current process as well as the cases that go smoothly. Otherwise, a before-and-after comparison can reward work that has merely disappeared from the measurement.

For one process, define what counts as a case and when it is complete. If its route is unclear, [map a real case first](/writing/how-to-map-a-business-process-before-automation/). A case might be one service request, measured from receipt to an accepted response. Record the trigger, accepted end state, process owner, study dates and rules for including or excluding cases. Decide, for example, whether a withdrawn request is excluded or recorded as incomplete, and apply that decision consistently.

The City of Mesa's [process management guidance](https://icma.org/sites/default/files/12425_24266.pdf#page=17) recommends collecting baseline information on the existing process and tracking problems before making changes. That means observing the work as it happens, including awkward cases, instead of relying only on the written procedure.

## Define the measures before collecting them

A quick response may still need correction, and a case can spend much longer waiting than anyone spends working on it. Separate measures make those differences visible.

Active person-time is the sum of separately observed human handling intervals, including review and correction when observed. Elapsed time runs from the agreed trigger to accepted completion, including waits. Acceptance records whether the output met the agreed criteria, checked by the nominated reviewer. Rework is further work following an identified defect.

Record the source and gaps for each observation. The sum of observed handling intervals is known person-time, but only a subtotal if an interval is missing. Don't add it to elapsed time. The measures answer different questions and can overlap, and neither is automatically a saving. Set the acceptance criteria and identify who applies them before collection. Record any change to the reviewer or standard that could affect the result.

## Collect cases across the working period

Choose a feasible observation window with the people doing the work. They can identify shifts, case types, workloads and exceptions that change the route or effort. Record how cases were selected and include ordinary cases and exceptions where they occur. A convenient handful from a quiet morning may help you try the log, but it may not describe the rest of the operation.

Spread observations over the chosen period. A [University of Waterloo paper on baseline data](https://uwaterloo.ca/business-and-industrial-statistics-research-group/sites/default/files/uploads/documents/rr-09-02.pdf) uses a manufacturing example to show how a study over time can reveal variation and why it may need to extend beyond its initial period. In a different setting, [NIST's laboratory measurement guidance](https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc222.htm) recommends covering relevant conditions and influences. For a business process, use these as reasons to consider the shifts, people and case mix that matter locally. Neither source supplies a fixed sample size for your workflow.

Use reliable system timestamps where available and a light manual log for work those records miss. For each case, note the source, observer, time boundaries, outcome and unresolved gaps. Check that timestamps refer to the events you intend to measure. A status change may record when someone updated a system rather than when the work happened.

If the window misses a busy period or an important kind of case, say so. Treat a thin baseline as provisional and extend collection when the missing conditions could change the decision. Unknown is not zero, and an unobserved exception is not evidence that exceptions never occur.

## Trace a summary back to a case

A case record lets you check what sits behind a summary and what is missing from it. The following service request and every figure in it are hypothetical. They illustrate a missing observation, not a customer's performance.

For hypothetical case SR-01, a request timestamp records receipt at 09:00. Staff logs record initial handling of 8 minutes and further handling of 7 minutes. No approval interval was recorded. The review and response record shows an accepted response at 12:00.

Here, acceptance means the response is complete and has received an authorised review. The hypothetical review record confirms that outcome, but does not record how long approval took. Elapsed time from 09:00 to 12:00 is 180 minutes. The two observed handling intervals total 15 minutes, a known subtotal rather than total handling time. Approval work is unknown. Rework is also unknown if no check for it was recorded.

In a real ledger, those gaps would prevent a complete handling-time total or a rework rate for that case. Check the record with the process owner and adjust collection before drawing conclusions from a summary.

## Compare a pilot on the same terms

For the pilot, retain the same unit of work, start and end points, acceptance criteria, sampling method and observation fields. Include human review, corrections and exceptions through accepted completion. If the pilot changes a boundary or creates a new review step, document it and explain how you made the comparison. Don't leave that work out just because it happens outside the new tool.

Show the number of cases and missing observations alongside any summary. Report incomplete cases separately, including how many did not reach accepted completion. Look at the spread and case types as well as the average. A shorter average can conceal a longer wait for a particular kind of request, or reflect a different mix of easy and difficult work.

Record concurrent changes in staffing, demand, policy and case mix. A before-and-after difference describes what was observed, but it does not by itself establish that automation caused the difference. Use the evidence alongside a separate [check of the workflow before routine use](/writing/how-to-check-an-ai-workflow-before-routine-use/), including representative cases and exceptions. When you have credible observations and costs, the guide to [calculating automation ROI](/writing/ai-automation-roi-for-smes/) can help with the financial appraisal.

## Decide whether the baseline is ready

A baseline can inform a comparison when its boundaries and gaps are clear enough to interpret the result. If missing work or operating conditions could change the decision, keep it provisional and collect more evidence where the gap matters.

Agree the case definition with the process owner and record one real case together. Use what you learn to refine the log before collecting the rest of the baseline.
