---
layout: note
title: "Revocation is the test nobody writes"
slug: revocation-test
date: 2026-11-28 12:00:00 +0100
last_modified: 2026-11-28
order: 4
category: Security
read_time: 5
description: "Why access tests should prove that access is taken away, how to test revocation with a session already open, and a short checklist for doing it."
homepage_description: "Teams test that access is granted. The failures live in whether it is taken away."
archive_description: "Removing a user from a workspace locked them out of the console and left the end-user app working. A method and checklist for revocation tests."
deck: "Granting access is the path everyone tests. Taking it away, while a session is still open, is where two access models can quietly disagree."
source_prefix: "The verification approach behind this note is summarized in"
source_label: "my working method"
source_url: "/#method"
cta_label: "Discuss an access-control review"
---

<p class="article-lead">Access-control tests usually check the grant path: add a user, confirm they can get in. The opposite case gets tested much less often: remove a user, then confirm they can no longer act. On a client engagement built on a third-party platform, that test turned up the surprise.</p>

## Two surfaces, two access models

The platform has two surfaces. An admin console is governed by workspace membership. Published end-user apps each have their own allow-list, and that list holds platform-wide accounts, not workspace members. The two lists are independent: being in one says nothing about the other.

## The test

Setup: a test user who was an ordinary member of the workspace and on the app's allow-list, with an admin console session open and the app open in another tab. I applied one revocation at a time, recording the time of each action and what each surface did, first without a reload and then after one. Before the second step I put the user back in the workspace and on the list.

<div class="article-table" role="table" aria-label="Revocation test results"><div role="row"><span role="columnheader">Action</span><span role="columnheader">Via</span><span role="columnheader">Console</span><span role="columnheader">Open app</span></div><div role="row"><span role="cell">Remove from workspace</span><span role="cell">Admin API, success</span><span role="cell">Sent to login at once</span><span role="cell">No effect. Runs before and after reload. Still on the app's list</span></div><div role="row"><span role="cell">Remove from app list</span><span role="cell">UI only</span><span role="cell">—</span><span role="cell">Permission error as soon as the tab regained focus, no reload</span></div><div role="row"><span role="cell">Suspend account</span><span role="cell">Admin API, success</span><span role="cell">Not observed</span><span role="cell">Run attempt hung and never appeared in the run logs. After reload: login, then a suspension message</span></div><div role="row"><span role="cell">Reactivate account</span><span role="cell">Admin API</span><span role="cell">—</span><span role="cell">Access restored. App list still intact</span></div></div>

## What each result means

**Removing the user from the workspace** looks like offboarding. The API call succeeded and the console locked the user out at once, so a test that only watched the console would have passed. Yet the app kept working, because removal touched only one of the two access models.

**Removing the user from the app's list** worked immediately, even in an already-open tab: the front end triggered the permission check, and the server refused. But only the UI could do it. The admin API could not, so a provisioning service could not automate it per app.

**Suspending the account** cut off the open app. Because accounts are platform-wide, that suits someone who leaves the platform entirely. It is too broad for a user who leaves one customer's tenant and still needs access elsewhere.

**Reactivating the account** restored access to the app, list included. Suspension leaves the grants in place, so whoever suspends an account still has to decide what happens to them.

<aside class="article-callout"><strong>The revocation rule</strong><span>A successful removal call proves the request was accepted. Only an attempted action on every surface, after the removal, proves that the access is gone.</span></aside>

While the account was suspended, the console's members view still showed it as an ordinary member. So even the operator's own view of access was unreliable.

## The method worth reusing

**Open the session before you revoke.** A fresh login after removal tests only the login check. Most revocation gaps live in sessions that already exist. The vendor's documentation warned that open sessions might keep access until they expire. I did not see that here, but neither the warning nor my observation is a guarantee.

**Observe each surface separately.** The console and the app gave opposite answers to the same removal.

**Attempt an action, not just a page view, then check whether it reached the server.** During the suspension, a run attempt in the open tab simply hung. Runs from the app normally appear in the run logs. This one never did, which showed that it had not executed.

## What I did not test

- **Replaying the old session after list removal.** The permission error replaced the form, so I sent no run with the old session afterwards. The result shows the server refusing the front end's permission check, not that every server path refuses.
- **Group-based revocation.** Putting a group on the app's list and removing the user from the group is the route the admin API could plausibly automate. I have not tried it.
- **The console during suspension.** I did not observe the already-open console session.
- **Realism.** Everything ran on one test app without a model.

## A revocation checklist

1. List every access model the system has, one per surface.
2. Open a session on every surface before you revoke anything.
3. Revoke one mechanism at a time, and restore the starting state between steps.
4. Timestamp each action and each observation.
5. On each surface, attempt a real action, without a reload and after one.
6. Check server logs, not just the UI, to confirm whether a refused action executed.
7. Replay old sessions or tokens after the removal.
8. Check each mechanism's scope: one app, one tenant, or the whole platform?
9. Test the undo. Find out what reactivation or re-adding restores.
10. Compare what the admin views report against what actually happened.

Granting access is a feature, so somebody demos it. Revoking access is a promise, so somebody has to break it on purpose to find out whether it holds.
