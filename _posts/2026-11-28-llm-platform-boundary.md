---
layout: note
title: "What an LLM app platform won't do for your product"
slug: llm-platform-boundary
date: 2026-11-28 10:00:00 +0100
last_modified: 2026-11-28
order: 2
category: Architecture
read_time: 5
description: "A build-versus-buy checklist for multi-tenant AI products built on a third-party LLM app platform: what the platform runs, and what the product must still own."
homepage_description: "The platform runs the agents. Tenancy, attribution, quotas, and data protection still belong to the product."
archive_description: "Where a third-party agent platform stops and the product begins: identity, usage attribution, model provenance, quotas, automation gaps, and log visibility."
deck: "Buying the agent runtime does not buy the product around it. The boundary has to be mapped requirement by requirement."
source_prefix: "The principle behind this note is the one stated on"
source_label: "the homepage"
source_url: "/#problem-title"
cta_label: "Discuss a platform boundary"
---

<p class="article-lead">I am currently working, as a freelancer and under NDA, on a multi-tenant AI product built on a third-party LLM app platform: the kind that lets users assemble agents and workflows without code, then serves them. Buying that layer is a reasonable decision. It removes the agent builder, the runtime, and the hosting of each agent's end-user app. It does not remove the product.</p>

## The model call is still the middle of the system

A platform like this owns the part of the system that is easiest to demo: an agent receives input, calls a model and some tools, and returns an answer. Everything a paying customer, an auditor, or a support team will ask about sits around that call: who the user is, which tenant they belong to, what they consumed, which model answered, who can read the conversation, and how it gets deleted.

None of that is a criticism of the platform. It was built to run agents, not to be the system of record for someone else's customers. The engineering risk is assuming otherwise and discovering the gap after the architecture has been committed.

## The boundary, concern by concern

The table below is the checklist I now work from. The status column matters: on this engagement, only a few rows describe behaviour already observed in a proof of concept. The rest are documented platform constraints or design hypotheses still being verified.

<div class="article-table" role="table" aria-label="Platform boundary checklist"><div role="row"><span role="columnheader">Concern</span><span role="columnheader">The platform gives</span><span role="columnheader">The product must own</span><span role="columnheader">Status</span></div><div role="row"><span role="cell">Tenancy</span><span role="cell">Tenants, members, roles via an admin API; no mapping from token claims</span><span role="cell">Tenant mapping; users and roles as source of truth</span><span role="cell">Lifecycle observed in PoC; design hypothesis</span></div><div role="row"><span role="cell">End-user identity</span><span role="cell">A caller-supplied user identifier, not authenticated</span><span role="cell">A backend-for-frontend that sets it</span><span role="cell">Documented constraint; design hypothesis</span></div><div role="row"><span role="cell">Usage and cost</span><span role="cell">Metrics without the user; gateway sees only the tenant credential</span><span role="cell">Per-user and per-agent attribution</span><span role="cell">Constraint confirmed; design open</span></div><div role="row"><span role="cell">Model provenance</span><span role="cell">No record of the router's choice</span><span role="cell">The answering model, where users must see it</span><span role="cell">Hypothesis</span></div><div role="row"><span role="cell">Plan quotas</span><span role="cell">No per-tenant agent limit; owner role not restrictable</span><span role="cell">Counting and enforcing plan limits</span><span role="cell">Open</span></div><div role="row"><span role="cell">Automation</span><span role="cell">Publishing and API keys only in the UI</span><span role="cell">A workaround, or an explicit list of manual steps</span><span role="cell">Gap documented</span></div><div role="row"><span role="cell">Log visibility</span><span role="cell">Owners and admins see every run's inputs and outputs</span><span role="cell">A data-protection decision on those roles</span><span role="cell">Observed in PoC; decision open</span></div><div role="row"><span role="cell">Retention, marking, accessibility</span><span role="cell">Several data stores; no output-marking hook; UIs outside product control</span><span role="cell">Cross-store deletion; AI-output disclosure; an accessibility position</span><span role="cell">Not yet covered</span></div></div>

Applying that source of truth through the admin API is a design problem of its own: the provisioning service, not the platform, has to remember what it created.

Three rows deserve a sentence more.

**Identity.** If the platform's end-user app accepts a user identifier from whoever calls it, that identifier is a label, not an authentication. A frontend that sets it can set any value. The only safe place to set it is a server-side component that has already authenticated the user—here, a backend-for-frontend.

**Attribution.** Usage and limits per user and per agent were explicit requirements, and the platform offered little to build them on: its metrics carry no user, and model calls do not carry custom headers that the gateway could read. Whatever attributes cost to a person or an agent has to be built and published by the product.

**Log visibility.** The platform's admin role is a convenience for whoever builds agents. It is also a role that can read every conversation in the tenant. That turns a role assignment into a data-protection question, and it conflicts with any requirement that operators never see content.

<aside class="article-callout"><strong>The boundary rule</strong><span>If the platform does not record it, enforce it, or expose it through an API, the product owns it—and the architecture has to say where.</span></aside>

## How the boundary surfaced

The method was deliberately boring. I took every requirement—product, legal, data protection, AI compliance, accessibility, operations—and mapped it against two things: what the platform's documentation says it does, and what a proof of concept shows it actually does. Each architectural element carries a label: requirement, documented constraint, observed behaviour, hypothesis, or open decision.

The most useful output was not the architecture diagram. It was the list of contradictions: places where two requirements disagree, or where a requirement assumes something the platform does not do. I recorded each one as a conflict with a linked open question, instead of resolving them silently in the design. Resolving a contradiction quietly is still making a product decision. It is just one nobody approved.

## What this note does not claim

This is not a finished architecture. Several rows above are hypotheses that a proof of concept may still overturn, and some will turn into vendor questions rather than code. I am also not claiming that building the agent runtime yourself would be cheaper; I have not costed that alternative.

The claim is narrower. Buying a platform moves the build-versus-buy line, but it does not remove it. The line has to be drawn explicitly, concern by concern, before the product promises something the platform was never going to do.
