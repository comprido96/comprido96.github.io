---
layout: note
title: "A balance that never goes negative, enforced by an async system"
slug: balance-never-negative
date: 2026-11-28 13:00:00 +0100
last_modified: 2026-11-28
order: 5
category: Architecture
read_time: 5
description: "Why a prepaid credit balance cannot be kept above zero by an asynchronous blocking pipeline, and how I would frame the decision between pre-checks, reservations, ceilings, and an explicit overdraft."
homepage_description: "A “never below zero” requirement on an asynchronous system is really a request for a number."
archive_description: "An open design question from client work: prepaid credits, concurrent streaming LLM calls, and why “check the balance first” does not deliver the guarantee."
deck: "The requirement said the balance must never go below zero. The architecture could only stop usage after the fact. Someone has to decide which one gives way."
source_prefix: "Surfacing a conflict before choosing a mechanism is part of"
source_label: "my working method"
source_url: "/#method"
cta_label: "Discuss a design decision"
---

<p class="article-lead">On a freelance engagement for an enterprise AI platform, customers buy prepaid credits that everyone on a subscription draws from. One requirement said the shared balance must never go below zero, even under concurrent use. The planned architecture stopped usage asynchronously. Both were written down. They cannot both hold, and resolving that is a product decision before an engineering one.</p>

This note is how I framed that decision. Nothing has shipped: the question is still open.

## Where the conflict comes from

Blocking was planned as a pipeline. Usage events flow to billing, which owns the balance and eventually signals a suspension. Only once that signal is acted on are new calls refused.

Each step is reasonable. Together they mean that between the balance reaching zero and access being suspended, requests keep running and spending. The design notes already conceded that the balance could dip slightly below zero, and that the requirement would need revisiting with product.

“Slightly” is the problem. How much, who absorbs it, and what the customer sees were all undecided.

## Why “check the balance first” is not enough

The obvious fix is a pre-check: before forwarding a request, read a cached copy of the balance and refuse if it is empty. That was the first mitigation on the table. It helps, but it does not deliver “never”.

- **The cache is behind the ledger.** It is only as fresh as the asynchronous pipeline that updates it.
- **The check and the spend are separate.** On a shared pool, several users can read the same positive balance at once, and all proceed.
- **The cost is unknown when you check.** A streaming LLM call is priced on output tokens that do not exist yet. A pre-check can confirm the balance is positive, not that it covers this request.
- **One request can be several calls.** A feature that fans one prompt out to several models needs the balance to cover all of them, not one.
- **Not every path passes the checker.** Some planned usage, such as agent apps published to end users, would bypass the backend that runs the pre-check.

<aside class="article-callout"><strong>The framing rule</strong><span>A “never” requirement on an asynchronous system is a request for a number: the maximum overdraft the business will accept, and who pays it.</span></aside>

## The options, and what each one buys

<div class="article-table cols-3" role="table" aria-label="Design options for enforcing a prepaid balance"><div role="row"><span role="columnheader">Option</span><span role="columnheader">What it guarantees</span><span role="columnheader">What it costs</span></div><div role="row"><span role="cell">Pre-check on a cached balance</span><span role="cell">Most requests at zero are refused</span><span role="cell">No bound on overdraft under concurrency or long streams</span></div><div role="row"><span role="cell">Reserve an estimate, then settle</span><span role="cell">A hard floor, if every path reserves</span><span role="cell">A synchronous ledger in the hot path</span></div><div role="row"><span role="cell">Per-request ceilings</span><span role="cell">Each request's worst case is known</span><span role="cell">Long answers get capped or truncated</span></div><div role="row"><span role="cell">Explicit bounded overdraft</span><span role="cell">An honest, testable requirement</span><span role="cell">Product and legal must agree on terms</span></div></div>

**Reserve, then settle.** At the start of a request, atomically deduct an upper-bound estimate: known input plus the maximum allowed output, at the model's price. If that would take the balance below zero, refuse. When the stream ends, settle the actual cost and release the rest. Only this option can honour “never” literally. The atomic step is a guarded transition: the write carries its precondition, and a write that affects nothing lost the race.

The price is real. Every request path, including those that bypass the backend today, now needs a synchronous owner of the balance, whose latency and availability join every model call. Someone must decide whether an unavailable ledger fails closed or open. Holds also make the visible balance lower than the true one during long streams.

**Per-request ceilings.** Capping output length, or metering the stream and cutting it at a budget, makes each request's worst-case cost knowable. Ceilings make a reservation estimate trustworthy, and turn a pre-check's overdraft from unbounded into roughly concurrent requests times the ceiling, plus what the pipeline delay lets through.

**A bounded overdraft, stated explicitly.** Rewrite the requirement as “the balance may go below zero by at most a stated amount”, and decide what happens to the negative part: absorbed, or deducted from the next top-up. Cheap to build, not cheap to agree: prepaid credit touches contract terms and what the customer is told when access stops.

## How I would decide

I would not start with a mechanism, but with four questions for product and legal:

1. Is “never below zero” a contractual or legal constraint, or a product expectation?
2. What is the largest cost one request can reach, and how many requests can draw on one pool at once?
3. Which usage paths can reach the model without passing the enforcing component?
4. Who owns the balance synchronously, if anyone has to?

If the first answer is “legal”, reservation with ceilings is the design, and its cost must be planned for. If it is a product expectation, a pre-check with ceilings and an explicitly agreed overdraft tolerance is likely proportionate. Either way, the outcome belongs in the requirement, not only in the code.

The contribution was not a clever mechanism. It was noticing that two documents disagreed, showing why the obvious fix left the gap open, and turning “slightly” into a decision with an owner.
