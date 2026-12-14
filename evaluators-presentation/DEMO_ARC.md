# Demo Arc — Lead to Loyalty, 360°

**Audience:** Pos Malaysia CMO + AI strategy officer.
**Total runtime:** 10–12 min of demo, inside the 30–35 min deck.
**Shape:** three browser tabs (MIRA, ADAM, IRIS), one shared backend. The demo
is the proof of the slide claim — every tab switch must show a state change
in the other tabs that the audience just caused.

**The one line the whole arc must earn:** *"You just watched a lead become a
customer, get shipped, get supported, and attribute itself back to the
campaign that sourced it — across three apps and one memory. No one wrote
glue code between them."*

---

## 0 · Pre-flight (do this before the audience walks in)

**Browser tabs, in this order, left to right:**

| # | Tab | URL | Starting view |
|---|-----|-----|---------------|
| 1 | MIRA | https://pos-frontend-mira.spov.akka.services | `/dashboard` |
| 2 | ADAM | https://pos-frontend-prod.spov.akka.services (or pos-frontend) | `/overview` |
| 3 | IRIS | https://pos-frontend-iris.spov.akka.services | `/conversations` |
| 4 | Deck | `generated/overview/index.html` (or shared URL) | slide 00 |

**Reset state before the room:**

1. In **MIRA inbox** (or dashboard refresh button if there is one) → confirm
   seed counts visible: should see ~162 leads, several campaigns, several
   open opps. If drift, hit the MIRA store's reset or hard-refresh the tab
   (seed re-loads with `?t=${Date.now()}` cache-buster — safe to force).
2. In **ADAM Overview** → platform-card should show the 7 stages with
   non-zero counts. If SIGNED is already high from a prior rehearsal, the
   pickup banner will be present on open — acceptable, but mentally note
   "I'll have one less SIGNED to pick up live." If you want it clean, hit
   the IRIS backend reset first (it clears support, not the platform).
3. In **IRIS inbox** → there should be ~7–12 convs across whatsapp/email/voice,
   mixed statuses. If the inbox is empty, click the `↻ Reset demo` button
   top-right.
4. Zoom level: 100%. Three tabs at 100% show the full chrome on a 1440×900
   screen with the console-stuff tucked away.
5. Deck in overview mode (full 18 slides, scroll).

**Pre-flight failure recovery:** if the platform backend is cold, every
`/relationships` call will hang for ~15 s on first touch. Open each tab
once before the room walks in to warm them up. Don't skip this.

---

## 1 · Act 1 — MIRA sees intent nobody else sees

**Slide anchor:** 07 (introducing MIRA) → 08 (MIRA at work).
**Tab:** MIRA.
**Target duration:** ~3 min.
**Opens with speech from slide 07 bottom + "let me show you."**

### Clicks
1. **MIRA → Leads** (sidebar). Audience sees the lead table.
   - Point at the top row — any lead with source "pricing-calculator" or
     "web-form" and score > 70.
   - **Spoken anchor:** *"This lead walked into Pos Malaysia four times to
     price the KL–Johor lane. The campaign tool over there saw nothing —
     no form was filled. MIRA sees it because MIRA reads behavioural signals,
     not form submissions."*
2. **Click the lead row** → `/leads/:id`.
   - Point at the activity timeline.
   - Point at the shared-memory badge (if present) that shows the account's
     prior stage — if ADAM has a record, MIRA knows the customer status
     before anyone types a word.
3. **Click `Promote to opportunity`** (button on lead detail).
   - A modal/opens; stage changes to `promoted`; opportunity appears.
   - **Spoken anchor:** *"That promote wrote a relationship record to the
     shared platform at stage QUALIFIED. Watch what happens when I sign
     it."*
4. **MIRA → Opportunities**. Find the newly created opp (sorted by newest).
   - Point at the predicted-value column and the momentum pill.
5. **Click `Sign`** on that opportunity.
   - The row shifts to `signed`, a toast or inline flash appears, the
     relationship advances to SIGNED on the platform.
   - **Keep speaking** — do not switch tabs yet. The audience should hear
     "now watch ADAM" before you move.

### What each click proves

| Click | Proves |
|-------|--------|
| Leads table | MIRA captures what form-based tools miss. |
| Promote to opp | A relationship record now exists in shared memory — not just in MIRA. |
| Sign | The same record moves to SIGNED; MIRA is done; ADAM should see it. |

### If this breaks
- Lead detail blank: the `/data/mira-seed.json` didn't load. Hard-refresh
  the tab (⌘⇧R). Narrate: *"demo seed, give it a second"* — don't apologise.
- Promote button disabled: lead must be at `qualified` to promote. Pick
  another lead row at `qualified` and continue.
- Sign button errors: the platform backend is slow. Fall back to narrating
  the attribution loop from slide 08 and swing back for the sign at the
  end of Act 3.

---

## 2 · Act 2 — The handoff (one-memory moment)

**Slide anchor:** 05 (three agents) stage-arc strip → 06 (one relationship).
**Tab:** ADAM.
**Target duration:** ~1.5 min — this is the money moment, don't rush.

### Clicks
1. **Switch to ADAM tab**, land on `/overview`.
2. The platform-card at the top should show a **pulsing +1 delta badge on
   SIGNED** (fade after 6 s — move within that window) and the **gold
   pickup banner** should be present reading "Pick up by ADAM — long-tail
   book onboarding started."
   - If the banner isn't visible: click the `↻` on the platform card.
   - **Spoken anchor:** *"MIRA signed, and ADAM already knows. Not because
     they're integrated — because they're reading the same record."*
3. **Click the `Pick up` button on the banner.**
   - Spinner briefly, then: SIGNED count drops, SHIPPING count rises with a
     pulsing +1 badge, banner disappears. Recent handoffs list below shows
     the lead's name.
4. **Pause.** Let the room sit with it.
   - **Spoken anchor:** *"That's a lead becoming a customer across two
     agents. The whole move was one HTTP call to one entity. No glue code."*

### What proves it
- The number movement across two tabs is the physical demo of slide 06's
  claim. If the delta badges don't pulse, the slide's claim is a drawing.

### If this breaks
- No delta badge visible: the refresh didn't run. Click `↻` manually and
  narrate: *"platform just caught up"*. The pickup still works.
- Pickup errors: the backend errored on one of the relationships. Narrate:
  *"ADAM processes one at a time — in production this would retry."* Click
  pickup again. One failure doesn't block the rest (built-in resilience).
- No SIGNED → nothing to pick up: skip to recent handoffs section, point at
  the lead's row in the list, segue to Act 3.

---

## 3 · Act 3 — ADAM runs the book

**Slide anchor:** 05 (three agents, ADAM card) → (ADAM already approved).
**Tab:** ADAM.
**Target duration:** ~2.5 min.

### Clicks
1. **Scroll down on Overview** to the "Agents at work" grid.
   - Point at the five lever cards. On each card is a **pulsing
     "🤖 Agent · N working"** pill — ADAM is live on the book right now.
   - **Spoken anchor:** *"Five levers, five mini-agents inside ADAM, each
     working a slice of the long-tail. The pill pulses because ADAM is
     actively processing accounts in each lever."*
2. **Click `Levers`** in the sidebar.
3. **Click a lever tab** (default `rankup`, or pick `slide` to show the
   churn work).
4. In the accounts table, point at the **Momentum column** (right edge).
   - Hover a row to show the tooltip explaining the derivation.
   - **Spoken anchor:** *"Momentum is ADAM's live read on each account —
     hot, warm, cold, critical. Not a static field: it's derived from
     tier movement, worst-dip and sustained-up signals. That's what
     'augment, not replace' looks like — the RM gets a read, not a
     spreadsheet."*
5. **Scroll back to Overview**, point at the **Channel activity** and
   **CSE offload** cards.
   - **Spoken anchor:** *"ADAM's actions reach customers over the three
     Pos channels. The CSE team gets ~X hours back per week. Not
     headcount — bandwidth to spend on the complex accounts no agent
     should touch."*

### If this breaks
- Lever tabs empty: the mart export didn't load. Narrate: *"the seed is
  the long-tail notebook export, let me show you the Overview instead."*
  Pivot to Overview channel/CSE cards; the arc still works.
- Momentum column missing: cache. Hard-refresh. Narrate the delay.

---

## 4 · Act 4 — IRIS answers the question

**Slide anchor:** 05 (three agents, IRIS card). No dedicated IRIS slide
beyond that — IRIS is already approved and this is a reminder that the
third agent reads the same memory the other two just wrote to.
**Tab:** IRIS.
**Target duration:** ~2 min.

### Clicks
1. **Switch to IRIS tab**, land on `/conversations`.
   - Top of page: **IRIS activity strip** with pulsing in-triage count,
     answered-today, avg first-reply, trending question type.
   - **Spoken anchor:** *"IRIS is reading the inbox right now. Three
     channels, three forms of inbound, one agent."*
2. Point at a conversation row with a **🤖 Needs review** or **🤖 Escalate**
   pill (not just an auto-triage).
   - **Spoken anchor:** *"Every row is already triaged. Auto means IRIS
     answered. Review means IRIS drafted and a human signs off. Escalate
     means it goes straight to a named RM — like 'account-blocked'."*
3. **Click an escalate row** (ideally one for an account that MIRA just
   signed — if you can find that account in the inbox, the arc closes
   even tighter). Otherwise any row works.
4. On the conversation page:
   - **IRIS trace strip** under the page head: Classified → Pulled from
     memory → Drafted → Replied. The current step pulses red; prior steps
     are green.
   - **Spoken anchor:** *"Classified the question. Pulled the relationship
     from the shared memory. Drafted the reply. Four steps, every one
     observable, every one auditable."*
5. In the side panel, point at the **IRIS reasoning block**:
   - Triage decision pill
   - Memory lookup status — if `found`, point at the stage ("stage Shipping")
   - Next-best-action line
   - **Spoken anchor:** *"This is the agent's read, in English. 'Pulled
     from memory, stage Shipping, next action: capture the consignment
     outcome back to shared memory.' The reply itself matches that read."*
6. **If time:** click `Generate agent reply`. Reply drafts and appears
   in the thread; the trace strip advances to Replied.

### If this breaks
- No convs: click `↻ Reset demo` in the top-right.
- Memory lookup is "miss" for every account: the account IDs in the
  support seed don't overlap with the platform seed. Narrate: *"first
  contact for this account — IRIS still answers from the knowledge base
  and will write a relationship record when the conversation closes."*
  The arc still works; the miss is honest.
- Generate reply errors: the spov-pos-support backend may be slow. Fall
  back to the already-replied conversations and read one aloud, pointing
  at the Cited evidence fields.

---

## 5 · Act 5 — The economics loop closes

**Slide anchor:** 14 (economics) → use the new "IN THE DEMO" proof chip
to pivot back to the demo.
**Tab:** MIRA.
**Target duration:** ~1.5 min.

### Clicks
1. **Switch to MIRA tab**, land on `/dashboard`.
2. Top row, 5th tile: **Attribution ROI**.
   - Point at the ROI pill (strong / ok / weak / pending colour) and the
     sub-line showing `RM X signed · RM Y in flight`.
   - **Spoken anchor:** *"That lead you just watched sign? It attributes
     back to the campaign it came from. Spend, leads, signed revenue —
     all in one record, so attribution is a lookup, not a reconciliation
     project."*
3. **Scroll to the Attribution panel** (below the funnel + shared memory
   split).
   - Walk the columns: Spend / Leads / Signed / Opps / Pipeline / Revenue
     / ROI.
   - Point at the top ROI pill. Point at a `pending` row and narrate:
     *"This campaign spent money and sourced leads, no sign yet — ROI
     pending, not failed."*
4. **Spoken anchor to close the demo:** *"You just watched a lead become
   a customer, get shipped, get supported, and attribute itself back to
   the campaign that sourced it. Across three apps. One memory. No one
   wrote glue code between them. Now let's talk about what you'd want
   the second time."*

### If this breaks
- ROI tile shows `—`: no signed opps have campaigns attached. Point at
  the per-campaign table where even `pending` rows show the mechanism.
- Attribution table empty: all leads have no `campaignId`. Narrate the
  mechanism from slide 14's claims; the structure in the demo is still
  visible even if the numbers are zero.

---

## 6 · Hand back to the deck

**Pivot slide:** 15 (roadmap) or 16 (the ask), whichever the pitch flow calls for.

**Spoken anchor:** *"Everything you just saw ran on one platform. One
runtime, one memory, one audit log, one governance surface. The three
agents are three concrete answers to one platform decision. Which brings
us to the ask."* → advance to slide 16.

---

## Timing budget

| Act | Target | Hard max |
|-----|--------|----------|
| 0 · Pre-flight | before the room | — |
| 1 · MIRA captures | 3 min | 4 min |
| 2 · Handoff | 1.5 min | 2 min |
| 3 · ADAM book | 2.5 min | 3 min |
| 4 · IRIS answers | 2 min | 2.5 min |
| 5 · Economics loop | 1.5 min | 2 min |
| **Total demo** | **10.5 min** | **13.5 min** |

If you're over at the end of Act 3, cut IRIS to just the inbox strip +
one row click and skip the Generate reply.

---

## Common failure modes + playbook

| Symptom | Fix | What to say |
|---------|-----|-------------|
| Platform cold-start (15 s hang) | Warm every tab pre-flight | — |
| Tab shows stale numbers | `↻` button on the platform card | *"platform caught up"* |
| Pickup banner missing | Click `↻` to refresh; otherwise narrate from recent handoffs | *"ADAM already picked these up earlier"* |
| Backend 500 on sign/pickup | Retry once, then fall through | *"one at a time — production would retry"* |
| Momentum column empty | Hard-refresh tab | brief delay narration |
| IRIS reset button hangs | Reload tab | *"support backend takes a second"* |
| Deck won't advance | `generated/overview/index.html` fallback | — |
| All three tabs disconnected | Narrate the arc from slide 06 using the stage strip | the slide alone is enough to sell the pattern |

---

## Post-demo (the question you want)

The question that proves the demo landed: *"If you had our marketing data,
what would the attribution number actually be?"* — because they are now
treating the mechanism as given, not the claim. Answer with slide 14's
honest-framing note: *"Give us the data; we'll size it."*

---

## Appendix — slide → demo element map

| Slide | Supporting demo element |
|-------|-------------------------|
| 05 three-agents | Stage-arc strip (new) → the live 7-stage platform card on every tab |
| 06 one-relationship | Pickup banner moment in Act 2 |
| 07 introducing-mira | MIRA sidebar + Leads list in Act 1 |
| 08 mira-at-work (new step 06 ATTRIBUTES) | Attribution panel in Act 5 |
| 09 platform | Nothing live-demos it; narration-only |
| 11 build-once | ADAM Overview channels/CSE strip (one agent, one platform) |
| 12 governance | IRIS reasoning panel (visible auditable triage) in Act 4 |
| 14 economics (new "IN THE DEMO" chip) | MIRA Attribution ROI tile + table in Act 5 |
| 15 roadmap | — |
| 16 the ask | — |

Every slide with a demo element must have been exercised live, or you've
left a slide carrying unproved weight. If you cut a demo act for time,
also cut or verbally soften the matching slide claim.
