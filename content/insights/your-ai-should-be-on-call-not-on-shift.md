---
title: "Your AI should be on call, not on shift"
slug: your-ai-should-be-on-call-not-on-shift
date: 2026-12-30
author: Prabhu Eshwarla
subtitle: "Let AI work out a pattern once and hand the routine to ordinary software, then make sure you know when to call it back"
description: "Why AI should not be paid to solve the same problem every day: Kelsey Hightower's Zero Token Architecture, and why software built from AI's understanding needs checks that call the AI and a person back when the world changes."
excerpt: "AI should not be paid to solve the same problem every day. Hand the routine to software, and build in a way to call the AI back when the world changes."
---

Imagine an importer whose goods arrive through thirty different shipping companies. Each one sends updates in its own format and its own words. One says "discharged", another says "unloaded at port", and a third sends only a code. Someone in the operations team reads all of these every morning to work out which shipments are late.

An AI agent is a good fit for this job, because it can read the messages and work out what each one means. After a few months, however, most of the variations are known, and the company is still paying a model to interpret the same phrases every day.

Kelsey Hightower calls the alternative Zero Token Architecture, which he sums up as "infer once, run everywhere". The AI works out the pattern, that understanding is turned into ordinary software, and the software does the daily work.

The same idea applies well beyond shipping. In procurement, suppliers quote in different units, currencies and delivery terms, and AI can work out how to put them on a common basis before a program takes over the routine comparison.

I have seen this in my own recent work with video footage, where cameras from different makers print the date and time in different places on the screen. I used AI to work out where the timestamp could appear and how to detect it, and I am now turning that into an ordinary program that does not need to ask the AI each time.

## When the world changes

Examples like these are why I agree with Hightower that AI should not be paid to solve the same problem every day. Where I would go further is on what happens afterwards, because in a real business, understanding something once is rarely enough. A shipping company changes its codes, a supplier introduces a new pricing structure, or a new camera is installed. The software does not know that the world has changed, and it may continue to produce confident, wrong answers.

## Putting AI on call

This is why I think of the fuller approach as putting AI on call. A hospital does not ask its most senior specialist to take every patient's temperature. Routine care follows agreed procedures, and the specialist is called when something does not fit. AI can work in the same way. It studies the work and helps write the rules, and people test those rules against past cases before approving them. Software then handles the routine, and checks are built in to notice when something no longer fits. Those cases go back to the AI and to a person, so that the rules can be improved.

I still want AI to be available wherever judgment is needed. But if I were reviewing an AI agent in my own organisation, I would ask the team two things: what has it learned well enough to hand over, and how will we know when to call it back?

---

*The importer in this article is an illustration.*

- [Kelsey Hightower, "ZTA: Zero Token Architecture", WeAreDevelopers World Congress North America, 2026](https://www.wearedevelopers.com/videos/100533-zta-zero-token-architecture)
