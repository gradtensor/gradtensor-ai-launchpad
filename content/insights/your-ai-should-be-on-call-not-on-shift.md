---
title: "Your AI should be on call, not on shift"
slug: your-ai-should-be-on-call-not-on-shift
date: 2026-12-30
author: Prabhu Eshwarla
subtitle: "Let AI work out a pattern once and hand the routine to ordinary software, then make sure you know when to call it back"
description: "Why AI should not be paid to solve the same problem every day: Kelsey Hightower's Zero Token Architecture, how to tell when an AI agent's work is ready to hand over to software, the checks that call it back when the world changes, and where AI should stay on shift."
excerpt: "AI should not be paid to solve the same problem every day. Hand the routine to software when it is ready, and build in a way to call the AI back when the world changes."
---

Imagine an importer whose goods arrive through thirty different shipping companies. Each one sends updates in its own format and its own words. One says "discharged", another says "unloaded at port", and a third sends only a code. Someone in the operations team reads all of these every morning to work out which shipments are late.

An AI agent is a good fit for this job, because it can read the messages and work out what each one means. After a few months, however, most of the variations are known, and the company is still paying a model to interpret the same phrases every day.

Kelsey Hightower, a well-known figure in cloud computing, calls the alternative Zero Token Architecture, which he sums up as "infer once, run everywhere". The AI works out the pattern, that understanding is turned into ordinary software, and the software does the daily work.

## Where I have seen this in practice

I came across the same situation in my own recent work with video footage. Cameras from different makers print the date and time in different places on the screen, and I needed to read them reliably. I used AI to work out where the timestamp could appear and how to detect it, and I am now turning that into an ordinary program that does not need to ask the AI each time.

The same pattern appears in many parts of a business. In procurement, for example, suppliers quote in different units, currencies and delivery terms. AI can work out how to put those quotes on a common basis, and a program can then take over the routine comparison.

So I agree with Hightower that we should not pay AI to solve the same problem every day. Where I would go further is on what happens before the software takes over, and what happens afterwards.

## When an AI agent is ready to hand over its work

Let us go back to the importer. In the first few weeks, the agent meets new phrases almost every day, and it would be too early to replace it. Over time the surprises become rare, and the operations team can write down on a page or two what each shipping company's messages mean. I would treat that as the first sign that the work is ready to be handed over. If the team cannot explain the rules in plain language, they do not yet understand the work well enough to automate it.

The second sign is that there is a reliable way to test the result. The importer has months of past messages, and it knows when each shipment actually arrived. The AI can use some of that history to help write the software, while the rest is kept aside to test it. This separation matters, because software will naturally do well on the examples it was built from. The test should also include the awkward cases, such as a shipment split across two vessels or a message that was later corrected.

Once the software has passed, a named person who understands the business should approve it. That person does not need to read the code, but should be able to read the rules and agree that this is how the company wants its shipments to be handled.

## How to know when to call the AI back

This is the part that I think receives too little attention. Suppose one shipping company revises its codes, and the code that used to mean "arrived at port" now means "expected at port". The message looks the same as before, so the software reads it without any error and marks the shipment as arrived. The operations team books trucks to collect goods that are still at sea.

Nothing has failed in the technical sense, and that is why it is easy to miss. The software does not know that the world has changed, so the checks have to be designed in from the beginning. In this case, a simple comparison would be enough. If a voyage normally takes three weeks and a shipment is marked as arrived after eight days, the record should be set aside for someone to look at. In my video work, a similar check is that time should move forward sensibly from one frame to the next.

Checks of this kind will not catch everything, so I would also have a person review a small random sample every month. Anything the software does not recognise, and anything that fails a check, should go back to the AI and to a person. The AI can suggest what has changed and propose a new rule, but that rule should go through the same testing and approval as the first one.

This is why I think of the approach as putting AI on call. A hospital does not ask its most senior specialist to take every patient's temperature. Routine care follows agreed procedures, and the specialist is called when something does not fit.

## Where AI should stay on shift

Some work never settles into rules, and it would be a mistake to force it. A customer's complaint has to be understood in its own context, a contract negotiation depends on what the other side wants, and people who commit fraud keep changing their methods. In work like this, almost every case needs some judgment, and AI may need to be involved every day, with people overseeing it.

Many processes contain both kinds of work. The importer can use ordinary software to read the shipping updates, and still use AI to help draft a reply to a customer whose order is late. The decision is best made for each step, and not for the process as a whole.

## Two questions to ask your team

Many companies now report how many AI agents they have and how many tasks those agents complete. I would find it more useful to know how much of that work still needs AI. If I were reviewing an AI agent in my own organisation, I would ask the team two questions. What has it learned well enough to hand over, and how will we know when to call it back?

---

*The importer in this article is an illustration.*

- [Kelsey Hightower, "ZTA: Zero Token Architecture", WeAreDevelopers World Congress North America, 2026](https://www.wearedevelopers.com/videos/100533-zta-zero-token-architecture)
