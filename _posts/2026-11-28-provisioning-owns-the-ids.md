---
layout: note
title: "Your provisioning service owns the IDs"
slug: provisioning-owns-the-ids
date: 2026-11-28 11:00:00 +0100
last_modified: 2026-11-28
order: 3
category: Architecture
read_time: 6
description: "When a product provisions tenants and users on a third-party platform through its admin API, identity, idempotency, and naming have to live in the product's own service."
homepage_description: "A third-party admin API's quirks are the design brief for the service that calls it."
archive_description: "What testing a platform's admin API by hand taught me about storing IDs, normalising emails, retrying safely, and owning the resources you create."
deck: "When your product creates tenants on someone else's platform, the platform's quirks are not edge cases. They are the design brief."
source_prefix: "The same principle on the inbound side—idempotent webhooks and guarded transitions—is described in"
source_label: "the Dymora case study"
source_url: "/work/dymora/"
cta_label: "Discuss an integration"
---

<p class="article-lead">On a freelance engagement, the product had to create tenants and user accounts on a third-party LLM application platform through its admin API. Before designing the provisioning service, I called that API by hand against a test environment and wrote down what it actually did, not what the documentation implied. Few findings were serious on their own. Together, they decided the design.</p>

## What the API actually did

<div class="article-table cols-2" role="table" aria-label="Observed admin API behaviour and design consequences"><div role="row"><span role="columnheader">Observed</span><span role="columnheader">Consequence for the caller</span></div><div role="row"><span role="cell">Creating a tenant twice with the same request created two tenants</span><span role="cell">Idempotency must live on my side</span></div><div role="row"><span role="cell">Search filters disagreed: some substring, some exact; most case-sensitive, one not</span><span role="cell">Never treat a search result as an identity</span></div><div role="row"><span role="cell">Email uniqueness ignored case; email search did not</span><span role="cell">Normalise before every comparison</span></div><div role="row"><span role="cell">Adding an account to a tenant sometimes returned a 500, then succeeded on retry</span><span role="cell">Retry known-transient errors, but only where retry is safe</span></div><div role="row"><span role="cell">An update endpoint replaced the whole object and rejected partial bodies</span><span role="cell">Send the full object</span></div><div role="row"><span role="cell">Ownership transfer existed but was undocumented</span><span role="cell">Test the operations you need, not the ones listed</span></div><div role="row"><span role="cell">Accounts and groups belonged to the platform, not to a tenant</span><span role="cell">Name and own what you create</span></div></div>

## Identity: store the platform's IDs, never look up by name

The tempting design is to treat the platform as the database and search by name or email. The table makes that unreliable. A substring filter can return a different tenant whose name contains yours. A case-sensitive email search can miss an account that the case-insensitive uniqueness check says already exists, so the service searches, finds nothing, tries to create, and receives a conflict.

The rule is simple: when the platform returns an ID, store it beside my own record and use it for every later call. Search exists only to recover from an uncertain state, such as a timeout during a create. Even then, the service picks the result whose name or email is identical after normalisation, not whatever the filter returned first.

Emails get lowercased before every call and every comparison. That one line removes the search-misses-then-create-conflicts loop.

## Idempotency: make it yours

The platform was inconsistent. Adding a member behaved as create-or-update and was safe to repeat. Deleting a tenant returned success even when it was already gone. Creating a tenant was neither: a repeated request produced a duplicate.

So the service cannot assume a retried step is harmless. Each provisioning request gets its own idempotency key and a state record with one entry per step. The order is partly forced by the API: a tenant cannot be created with an owner account that does not exist yet, and members can only be linked once their accounts exist. Each completed step stores the ID it produced. A restart resumes from the last completed step instead of re-running creates.

<aside class="article-callout"><strong>The provisioning rule</strong><span>The platform holds the resources. The provisioning service holds the identity, the order of operations, and the memory of what already happened.</span></aside>

## Retries: careful, not automatic

The intermittent 500 on adding an account appeared on accounts that had been deleted and recreated, and later on one that had only been removed from a tenant and added back. Every time, the second attempt succeeded. Adding a member is safe to repeat, so a short wait and a retry is the right response there, and the root cause goes to the vendor as a bug report.

The same reflex is wrong on a non-idempotent create. A 500 there is an uncertain outcome: the tenant may or may not exist. The safe path is to check, by exact match, before trying again.

## Writes: full objects

One update endpoint replaced the whole object and rejected a body containing only the changed field. The service reads the current object, changes one field, and sends all of it.

Ownership transfer was a necessary operation the documentation did not list; the ordinary role update refused owner changes and pointed to it. After a transfer the previous owner lost the owner role, so reassigning that person's role is an explicit next step.

## Ownership: name what you create

Groups were scoped to the whole platform and carried no reference to any tenant. If two tenants each want a group called "Support", the platform will not keep them apart. The service names every group it creates with its own subscription identifier and treats those groups as its own: nothing else creates or edits them.

## The same rule on the inbound side

In my own SaaS, billing webhooks arrive unordered and at least once, so the durable event record is written in the same transaction as the state change, and lifecycle changes go through guarded transitions. Provisioning is the outbound version of the same problem: when the other system cannot promise idempotency or stable lookups, your side keeps the record of what happened.

The useful habit is not distrust of one API. It is to test the operations your product depends on before designing around them, and to let the observed behaviour, not the endpoint list, define what your service must own.
