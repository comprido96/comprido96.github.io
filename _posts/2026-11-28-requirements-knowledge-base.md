---
layout: note
title: "A requirements knowledge base where an agent's guesses can't pass as facts"
slug: requirements-knowledge-base
date: 2026-11-28 09:00:00 +0100
last_modified: 2026-11-28
order: 1
category: Delivery
read_time: 5
description: "How I turn requirement documents and vendor documentation into a small, agent-maintained wiki where every claim carries a source, a status, and a visible boundary between fact and inference."
homepage_description: "An agent-maintained requirements wiki where every claim carries a source and a status."
archive_description: "Immutable sources, compact citations, labelled inferences, and a permanent open-questions register: the rules that keep an agent-written knowledge base reviewable."
deck: "An agent will write most of the wiki. The structure decides whether a reviewer can tell its sources from its reasoning."
source_prefix: "This method sits inside the delegation workflow described in"
source_label: "How I use coding agents without outsourcing engineering judgment"
source_url: "/notes/coding-agents-judgment/"
cta_label: "Discuss a requirements phase"
---

<p class="article-lead">An enterprise engagement often starts with the same pile: business-requirement documents at different levels of maturity, a proof-of-concept plan made mostly of hypotheses, meeting notes, and a vendor's documentation. Some of them disagree. The tempting move is to ask an agent for one coherent summary. Coherence is exactly the problem.</p>

A fluent summary resolves contradictions silently, promotes hypotheses to facts, and fills gaps with plausible text. On an engagement under NDA, I had the agent build a small, linked wiki instead, where every claim is traceable and every guess is visible as one. This note describes the method, not the client's content.

## Sources are immutable; the wiki is derived

The original documents are never edited. They are the only source of truth; glossary, architecture view, requirements, use cases, and open questions all derive from them. A short guide maps each source to a citation tag, its maturity (approved, work in progress, draft), and the IDs it contains. A draft requirement and an approved one are not equal evidence.

When a source changes, the agent diffs the versions, including added, removed, or renumbered IDs, and updates every affected citation. A new document is read in full; then the agent asks me what to extract instead of redistributing it on its own.

## Citations, verbatim IDs, labelled inferences

Every statement taken from a source carries a compact citation, such as `[SPEC-A REQ-nn]` or `[Plan §Hypotheses]`. IDs are kept verbatim. If two documents reuse an ID, the citation carries the document prefix; if a source contains a wrong ID, the citation keeps it as written and adds the correction in parentheses. A silently normalised ID is a claim the source does not make.

Agents are good at useful deductions across documents. That reasoning goes into an explicit `> **Inference:** …` block, never into the sourced text. In review, those blocks are where I check reasoning rather than references.

<aside class="article-callout"><strong>The inference rule</strong><span>The agent may reason beyond the sources. It may not let that reasoning look like a source.</span></aside>

## Conflicts go to a register, not to the agent's judgment

When two sources contradict, the agent does not pick one. It writes a conflict block stating both positions, each cited, and links an entry in a single open-questions register. For example, one document says a prepaid balance must never go negative, while the plan blocks spending asynchronously after usage is recorded.

Each entry has a type, an impact, a status, and a named decision owner. Its ID is permanent:

- never renumbered or reused; a new entry takes the first ID never used;
- a resolved entry stays, closed, with the decision taken and its source;
- on a split, the original ID stays with the first part.

Documents, reports, and conversations cite those IDs; renumbering would silently break them all.

## Every claim has a status

Citations say where a statement came from; status says how much weight it can bear.

<div class="article-table" role="table" aria-label="Claim statuses"><div role="row"><span role="columnheader">Status</span><span role="columnheader">Means</span><span role="columnheader">Must carry</span><span role="columnheader">Changed by</span></div><div role="row"><span role="cell">Requirement</span><span role="cell">Stated in a source</span><span role="cell">Source citation</span><span role="cell">A new source version</span></div><div role="row"><span role="cell">Hypothesis</span><span role="cell">To verify with a PoC</span><span role="cell">The plan that proposes it</span><span role="cell">A verification run</span></div><div role="row"><span role="cell">Verified by PoC</span><span role="cell">Behaviour observed</span><span role="cell">Report, environment, date</span><span role="cell">A re-run if either changes</span></div><div role="row"><span role="cell">Decision taken / open</span><span role="cell">A choice made, or pending</span><span role="cell">Its source, or a register entry</span><span role="cell">The named decision owner</span></div></div>

The rule that does the most work: *a verification confirms a behaviour; it does not take a decision.* A test can show that the platform supports a way of provisioning users. Whether the product should depend on it belongs to the product's owners. My status report ended with a table of decisions required, each with its owner and register entry, not with conclusions.

## Verification reports are first-hand, within limits

Working reports are snapshots and are generally not cited, with one exception: verification reports, recording calls, responses, and outcomes against a real environment. Their observations are cited as first-hand facts, with date and section, valid only for the environment and version tested. Their interpretations remain inferences.

## Tooling keeps the rules cheap

- **A link checker after every change.** A dependency-free script checks every internal link against existing files and headings and exits non-zero on a broken one. No change is closed until it passes.
- **A glossary that is searched, not read.** The agent greps for an entry by title or listed variant and reads only that range, so a large file never enters the context whole.

## What this does not guarantee

None of this stops mistakes. A citation can point to the wrong section; an inference can slip into sourced text unlabelled. I have not measured how many errors the structure catches.

What it changes is the shape of a mistake. An uncited sentence stands out. A citation can be opened and checked against what it supports. Review becomes a bounded task—follow references, read inference blocks, check open questions—instead of re-reading every source.

This is the contract from my [note on coding agents](/notes/coding-agents-judgment/), applied to requirements: the agent's output is a lead rather than proof, and decisions stay with the people who own them.
