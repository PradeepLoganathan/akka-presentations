# Speaker Notes — Lead to Loyalty, Every Pillar on One Platform

**Deck:** 18 slides · **Target run-time:** 30–35 minutes plus discussion · **Audience:** Pos Malaysia's Chief Marketing Officer and AI strategy officer (and anyone they bring).

**The job of this deck.** The long-tail deck asked for approval to build ADAM. The platform deck asked for Akka to be the standard platform for agentic AI, with ADAM as the first production system. This deck asks a third decision, bigger than either: **approve all three agents — ADAM, IRIS, and MIRA — as the first production wave on one platform.** Three demos, three domains, one memory, one governance. The agents have been demoed in limited functionality to prove the pattern. The decision in front of the room isn't whether they can be built. It's what they stand on.

**Tone.** Teach outcomes first, platform second. The CMO already knows what marketing is — don't re-teach the funnel. Lead with the pain *shape*: a relationship fragmented across silos. Then show the fix: one durable memory under three named agents. Akka is not named until slide 9.

**Sensitivities.**
- Pos is in a turnaround. Frame value as **cost-to-serve, revenue protection, risk** — **never** headcount or FTE reduction.
- Ministers have said publicly that AI must not cost postal workers their jobs. Always use **"augment, not replace"**; slide 12 reinforces.
- **No vendor names in slide text.** Not Salesforce, not Netcore, not FreshSales, not HubSpot, not Marketo. Generic categories only (campaign tools, CRM, pipeline, attribution). The critique keeps its teeth without naming anyone — this keeps the deck forwardable without accidentally insulting whichever vendor Pos ends up buying from.
- Three demos, **not** three production systems. ADAM was built and demoed. IRIS was demoed in limited functionality. MIRA will be demoed in limited functionality. Don't overclaim status — the audience knows what they've approved and what they haven't. The honest framing is actually the stronger pitch.
- Don't criticise existing vendors (AWS, delivery platform, incumbent CRM). Pos decides what to replace; Akka is the safe path to connect first, replace where it pays.

---

## Slide 0 — Title

**30 sec.** "You've seen two systems. Today we add the third, and ask you a bigger question — not whether these agents work, but **what they stand on.**"

The subtitle on the slide carries the three-demos framing: "ADAM for the long-tail book. IRIS for inbound support. MIRA for marketing. Each in limited functionality today. Each proving the pattern works. The decision is what they stand on."

**Segue:** "Before we talk platforms, let's walk the shape of a relationship at Pos."

---

## Slide 1 — A day in the life of a relationship

**2–3 min.** Walk the seven stages left to right. Pick one illustrative long-tail business — a mid-size online seller in Johor shipping 30 parcels a month — and narrate the arc:

- **Captured.** They fill out a web enquiry. They become a lead.
- **Nurtured.** They get a few emails. Case studies. A pricing calculator link.
- **Qualified.** They respond. They want to talk commercial terms.
- **Signed.** They sign up. They become a customer.
- **Shipping.** They start shipping. They're now an account.
- **Supported.** Their third parcel misses a delivery window. They ask where it is.
- **Retained.** Six months in, they're still shipping. The question is: will they still be here in year two?

**Don't name any system or tool.** The point of this slide is that the relationship is **one continuous arc**, not seven disconnected hand-offs.

**Anticipated Q:** "Isn't this just a customer journey map?" → "Yes — the shape is familiar. The question is whether anything in your stack today actually treats it as one thing."

**Segue:** "That's the shape. Now let's look at what breaks when you try to run it today."

---

## Slide 2 — What breaks today

**3 min.** Same seven-stage flow, now showing the data silos cutting across it. Walk three specific breakage moments — these are the ones that make the CMO wince:

- **Nurture doesn't see parcel history.** The retention campaign sends a prospect-stage promo to an account that had three failed deliveries last week. Everyone sees it. Nobody meant it.
- **Sales handoff loses nurture context.** The account manager re-asks the questions the lead already answered three months ago to the nurture tool. Trust leaks.
- **Retention doesn't see support.** A win-back campaign goes out the week after a complaint. Tone-deaf. The customer screenshots it on LinkedIn.

**Land the punchline:** "Four systems, zero shared memory. Your relationship is a Franken-record — the nurture tool knows a bit, the CRM knows a bit, the account system knows a bit, support knows a bit, nobody knows the whole thing. And every one of those seams costs money."

**Anticipated Q:** "Isn't this what a CDP solves?" → "Partly. A CDP is a warehouse — it collects. It doesn't act. The agents act. The question is what connects acts to data to governance, all under one set of rules. That's a platform question, not a CDP question."

**Segue:** "So the problem is structural. And the way most companies make it worse is by adding more tools."

---

## Slide 3 — The pilot trap, marketing edition

**2–3 min.** The CMO is being pitched campaign automation, CRM, pipeline, attribution — four tool categories, four stacks, four integration bills.

- **Gartner, June 2025:** over 40% of agentic AI projects will be cancelled by end-2027. Three reasons: cost, unclear value, weak risk controls. **All three are platform problems.**
- The slide shows four tool categories as bolt-together boxes. Each one has its own data model, its own governance surface, its own vendor contract, its own integration cost.
- Point-to-point connectors drift. Customer data splits across four systems that never fully reconcile. No shared memory between the agent that nurtures and the agent that serves. No shared governance across any of it. No single answer to "who is this relationship?" at any point in time.

**Punchline:** "You're not evaluating marketing tools. You're evaluating four more integration bills, four more governance surfaces, and four more places your customer data can disagree with itself."

**Segue:** "So what would you want instead? Let's name it."

---

## Slide 4 — What you actually want

**2 min.** Pre-reveal of the platform concept. Still no mention of Akka. Still no three-agent story.

- **One durable relationship memory.** Every agent reads it. Every agent writes to it. Every agent operates under one set of rules.
- **Approvals granted once, applied everywhere.** The security review, the data-protection review, the integration review — paid once by the platform, inherited by every agent that follows.
- **One answer, at any moment, to "who is this relationship?"**

Keep the slide at the concept level. No logos, no mechanics. The point is to let the audience *agree with the concept* before you tell them who built one.

**Segue:** "So what does that look like for Pos? You've already seen some of it."

---

## Slide 5 — Meet the three agents

**3 min.** First time ADAM, IRIS, MIRA appear together. Three cards, same shell, same shape.

- **ADAM** — Autonomous Digital Account Manager. Long-tail accounts. "You've seen this one. The 10,000-account book. Classify, prioritise, act. We demoed it a few weeks back."
- **IRIS** — Inquiry Response & Information Service. Inbound customer support. "You've seen the Support Inbox demo. Parcel tracking, pickup-centre information, FAQ. We showed limited functionality — the audit of 12 real customer questions. Hero scenarios Q1 and Q10 are already answerable."
- **MIRA** — Marketing & Relationship Intelligence Agent. Lead-to-customer. "This is the one we're introducing today. We'll walk through what she does in a few slides."

**Set the frame:** "Three demos, three agents, three domains. Each one, in limited functionality, proves the pattern works. The question in this room isn't whether these agents *can* be built. You've seen that. The question is whether they're built on **three different stacks or one.**"

**Segue:** "To make that question concrete, let me show you what the three of them look like when they work together on one relationship."

---

## Slide 6 — One relationship, three agents, one memory

**3 min. Hero slide. Thematic payoff.** The storyboard: one illustrative relationship walking all seven stages, each stage attributed to its owner.

- **Captured (MIRA)** — the lead comes in via a web form.
- **Nurtured (MIRA)** — tailored sequences; MIRA reads behavioural signals, chooses the next touch.
- **Qualified (MIRA)** — scoring crosses the threshold; MIRA hands to sales with full context.
- **Signed** — sales closes; the record transitions, carries the full nurture history forward.
- **Shipping (ADAM)** — the account is now in ADAM's book; classify, monitor, nudge.
- **Supported (IRIS)** — the customer asks a question; IRIS answers; the outcome is written back.
- **Retained (ADAM + MIRA)** — ADAM detects a volume dip; MIRA composes a win-back nurture informed by IRIS's recent interactions.

**Land the core message:** "This is what one relationship on one platform looks like. Not three records in three systems. **One record. Three agents. One memory.** Every agent sees what the others know, under the same rules. The relationship stays whole, from the first click to the twentieth year."

**Anticipated Q:** "Does this mean we throw out our CRM?" → "No. The CRM is one of the sources this memory draws from. We'll come to that. What changes is: it's not the only one, and it's not the one agents reason over."

**Segue:** "Let me zoom in on MIRA, since she's the new one."

---

## Slide 7 — Introducing MIRA

**2 min.** Role definition. Where she fits.

- **MIRA — Marketing & Relationship Intelligence Agent.**
- **What she does:** Captures leads from every inbound channel. Enriches them. Nurtures with content tailored to their actual context. Scores them. Hands qualified ones to sales. Measures. Learns.
- **What makes her different from a campaign tool:** she reads from the same memory ADAM and IRIS write to. The nurture she composes for a dormant account knows what ADAM has already tried, what support has already resolved, what the account's shipping pattern has looked like for the last six months. A standalone campaign tool reasons over what it was handed. MIRA reasons over everything.
- **Why that matters commercially:** your best next prospect is often an existing account that's gone quiet. MIRA sees them. Her tools don't.

**Segue:** "Let me make that concrete with one scenario."

---

## Slide 8 — MIRA at work: the silent-account nurture

**3 min.** One specific, concrete, demoable scenario. The one that compounds with ADAM's data and visibly proves the shared-memory story.

**The setup.** Pos has roughly 10,000 long-tail accounts. A chunk of them go quiet every quarter — parcel volume drops, no response to generic campaigns, no inbound support activity. Today, nobody actively re-engages them. Marketing doesn't know they're quiet; account managers can't individually chase 10,000 accounts.

**What MIRA does.**
1. **Reads ADAM's classification.** Identifies the cluster: accounts that moved from "healthy" to "silent" over the last 60 days, within a particular revenue band.
2. **Reads account context.** Volume trend, pickup-centre usage, last three support interactions (from IRIS), industry, geography.
3. **Composes.** Writes a nurture message tailored to each account's actual history. Not "we miss you" generic. "We noticed your pickup-centre usage shifted from Johor Bahru to Shah Alam in July; here's what changed in our pricing for your lane."
4. **Routes for approval.** The human account owner reviews and approves (or edits).
5. **Sends. Measures. Learns.** Response rates feed back into the next pass.

**The key line:** "A standalone campaign tool can't do this because it never sees the account layer. MIRA can do this because she's on the same platform as ADAM and reads the same memory."

**Segue:** "So that's one agent doing one thing. Now let me show you what the three of them stand on."

---

## Slide 9 — The platform underneath

**3 min.** This is where Akka appears for the first time. Reuse the platform-deck slide-6 structure: four layers.

- **Specify.** Business owners describe the system in a spec. Changes that drift from the spec are blocked. Marketing, sales, and compliance owners sign off on what MIRA may do; the platform keeps the build true to it.
- **Verify.** Governs what agents may do and records what they did. For marketing specifically: consent, PII handling, cross-channel audit trail.
- **SDK & runtime.** Where agents, workflows, and memory live. Agents resume rather than restart after failure.
- **Optimize.** Routes each task to the best-value model and trains smaller ones on Pos data over time.

**The continuity line, said explicitly:** "This is where ADAM runs. Where IRIS runs. Where MIRA will run. Same platform. Not a separate marketing stack."

**Keep it at "what it does for you."** Do not go component-by-component. The CMO doesn't need to care about Workflows vs. Entities.

---

## Slide 10 — Connect, don't rip out

**2–3 min.** **Load-bearing slide for CMO.** Defuses the "you're attacking our vendor evaluation" reaction before it forms.

Pos is evaluating marketing tools. Pos has an existing CRM. Pos has a data lake on AWS. **None of that gets ripped out.**

- **Connect.** Day one, MIRA works alongside the existing CRM, campaign tools, data lake, pipeline tools through standard interfaces. They stay. They do their jobs.
- **Take over, where it pays.** Over time, as Akka builds up its own durable record of the relationship, specific journeys can run end-to-end on the platform in parallel with the old tools, until the business owner is confident the agent handles it better.
- **Retire, if and when.** Switching off a tool becomes a controlled decision — made under the same approvals, guardrails, and audit trail the platform already runs on. Not a big bang. Not a forced migration.

**Say it directly:** "We're not asking you to not evaluate the marketing tools you're looking at. Evaluate them. If they're the right fit, buy them. The question we're asking is different: **what sits above them.**"

**Segue:** "Let's talk about why this gets cheaper, not more expensive, as you add agents."

---

## Slide 11 — Build once, benefit three times

**2–3 min.** The economic argument. Aimed primarily at the CMO (speed-to-value), secondarily at the AI strategy officer (reinforces the platform-deck slide 8 reuse story).

**Hypothetical, not retrospective.** Say it clearly: once the platform is standardised, the second and third agent builds are cheaper than the first — because the integrations, approvals, policies, and guardrails are already in place.

- **Approvals granted once.** ISG, risk, data protection, architecture review the *platform*, not every project. After the first production build, each new agent is a use-case check against approved patterns, not a full review from zero. **This is usually the biggest time saving.**
- **Integrations built once.** The connectors to AXIS, your CRM, your data lake, your delivery platform are platform-level infrastructure. MIRA doesn't rebuild them. The fourth agent doesn't rebuild them.
- **Policies, guardrails, evaluators shared.** Every agent is held to the same consent rules, the same PII handling, the same audit standard.
- **Agents and skills can be reused too** — but they are the smallest part of the gain.

**On the illustration:** the proportions on the bars are illustrative. **Do not quote them as measured.** The qualitative point is: on a point-tool stack, every new project pays the full stack cost; on a platform, you pay most of it once.

---

## Slide 12 — Governance and Malaysia's AI rules

**3 min.** Resharpened for marketing. Marketing data is where governance risk is highest — volume, PII, consent, cross-channel.

- **Malaysia's AI Governance Bill is out for consultation** (NAIO, 10 July 2026): risk tiers, incident reporting, duty of care. Say **"proposed"** — it is not law yet.
- **PDPA amendments already apply.** For marketing, that means consent capture, purpose limitation, access rights, breach notification.
- **Map the four platform moves onto four obligations:**
  - Classify (which agent, which data, which risk tier) → risk-tier obligations
  - Approve (business owner signs the spec) → duty of care
  - Enforce (platform blocks drift from the spec) → incident prevention
  - Prove (every action logged, every decision replayable) → audit and reporting
- **Frame governance as a feature, not a tax.** The platform does the hard parts for you. The alternative — stitching compliance across four separate marketing tools — is where companies get into trouble.

**Augment, not replace** — human owner on every agent. Say it explicitly for the marketing context: MIRA composes; a human approves; the approval is logged; the human can override.

---

## Slide 13 — The enterprise map

**3 min.** **Replaces the pilot-trap map from slide 3.** Same enterprise. Different foundation.

Six domains:
- **Marketing** (MIRA, gold)
- **Sales** (candidate)
- **Accounts** (ADAM, gold)
- **Support** (IRIS, gold)
- **Operations** (candidate)
- **Finance / HR / back office** (candidate)

**Say what the picture means:** "Three of these have demos today — gold. The other three are the next candidates. **You pick the order.** Each one, once built, inherits the approvals, integrations, policies, and governance the first three paid for. The second row is cheaper than the first. The third is cheaper again."

**Invite them in:** "Which of these three — sales, operations, back office — would your organisation fight hardest for next?"

**Note on reuse:** this map will back-port into the platform deck too, replacing its division-based card grid. Same visual, serves both decks.

---

## Slide 14 — The economics

**3 min.** **Risky slide — handle with discipline.** Every number on this slide is directional, drawn from industry benchmarks, flagged on the slide itself. We do not yet have Pos marketing data. When we have it, we derive Pos-specific numbers; today, this is the shape of the argument.

Three economic claims, each tied to a mechanism from earlier in the deck:

- **Lower cost per qualified lead.** Multi-tool stacks duplicate data acquisition, enrichment, and deduplication across tools. One platform does each once. Industry benchmarks on consolidated martech stacks put this in the range of **20–35% savings per qualified lead** vs. four-tool bolt-together. **Directional.**
- **Faster time-to-campaign-live.** Shared integrations and shared approvals mean new campaigns don't repeat setup work. Benchmarks on consolidated platforms put new-campaign setup at **days, not weeks.** **Directional.**
- **Retention lift from unified memory.** Agents that read support, account, and nurture history compose win-back and expansion messages that resonate. Industry benchmarks on behavioural-context-aware retention put lift in the range of **5–15% on at-risk cohort retention.** **Directional.**

**Say it before they ask:** "These are not Pos numbers. They are the shape of the argument from the industry. When we have access to your marketing data, we derive Pos-specific numbers; the mechanism doesn't change."

**Anticipated Q:** "What's the ROI case?" → "The honest answer is we need your data to size it. The deck we built for the long-tail book was priced from your transaction data; this one will be too, once we have the marketing data to work from."

---

## Slide 15 — The roadmap

**2 min.** Three horizons. Timings are proposals.

- **Horizon 1 (0–6 months): Build ADAM, IRIS, MIRA in production form on the platform, in parallel.** Three agents, one platform, first production wave. Shared integrations and shared approvals go in during this horizon — the whole underwater iceberg gets built once.
- **Horizon 2 (6–18 months): Four more domain agents.** Pos picks the order. Each one inherits the Horizon 1 foundation.
- **Horizon 3 (18–36 months): Scale.** New divisions onboard as self-service builds, platform team supports.

**The visual beneath the three horizons** shows the platform growing: approvals, integrations, guardrails, evaluators compound. Each horizon adds to the shared foundation.

---

## Slide 16 — The ask

**3 min.** Three decisions. One commercial moment.

1. **Approve Akka as the platform standard** for agentic AI across Pos Malaysia. (Same decision as the platform deck ask.)
2. **Approve the three agents as the first production wave:** ADAM, IRIS, MIRA, built in parallel on the platform.
3. **Pick the next two domain agents together.** Sales, operations, back office — Pos's choice, our shared next build.

**Next 30 days** (bulleted on slide):
- Technical kickoff on all three agents
- Governance and ISG review of the platform
- Access to marketing data to size the economics specifically for Pos
- First shared cohort of Pos engineers paired with Akka team

**Then stop talking.** Let them respond.

---

## Slide 17 — Closing

**30 sec.** One line on the slide: "**Lead to loyalty — every pillar, one platform.**"

Open the discussion.

---

## Claims to confirm before presenting

| Claim | Where | Status |
|---|---|---|
| ADAM demoed in limited form; not yet in production | Title, slides 5–6 | Factual as of this writing. Keep this honest — don't inflate to "approved" or "live". |
| IRIS demoed in limited form; 12 questions audited, two hero scenarios | Slide 5 | Factual. Hero Q1 + Q10 are the demo scenarios; both work end-to-end against spov-pos-support. |
| MIRA to be demoed in limited form | Slide 5, 7, 8 | Not built yet. Demo scope to be designed after deck approval; silent-account nurture is the hero scenario. |
| Gartner: 40%+ of agentic AI projects cancelled by end-2027 | Slide 3 | Gartner press release, 25 June 2025. |
| AI Governance Bill status | Slide 12 | NAIO consultation paper, 10 July 2026. Proposed, not enacted. |
| PDPA amendments apply to marketing | Slide 12 | Factual, cross-check with Pos's own legal reading. |
| Economic benchmarks (20–35% cost per qualified lead, days-not-weeks setup, 5–15% retention lift) | Slide 14 | Industry benchmarks, flagged as directional. Replace with Pos-derived numbers once marketing data is accessible. |
| Six-domain enterprise map | Slide 13 | Working taxonomy — confirm with Pos that these are the right six domains for the organisational language they use internally. |
| Next-30-days plan and roadmap horizons | Slides 15, 16 | Proposals. Adjust to what Pos can staff. |

---

## Notes on deck relationships

This deck is the **third in a sequence** of Pos Malaysia pitches:

1. **Long-tail deck** — approve ADAM build (5-lever programme, RM 3.48M target).
2. **Platform deck** — adopt Akka as the platform standard, ADAM as the proof.
3. **This deck (Lead to Loyalty)** — approve all three agents (ADAM, IRIS, MIRA) as the first production wave on the platform standard.

Each deck is standalone when forwarded (CMO reading this one does not need the previous two to make sense of the ask). Together they tell one coherent escalation story.

**Reuses from the platform deck:** the four-layer platform story (slide 9 here ≈ slide 6 of platform deck); the connect-don't-rip-out pattern (slide 10 here ≈ slide 11 of platform deck); the governance mapping (slide 12 here ≈ slide 12 of platform deck); the enterprise map (slide 13 here ≈ slide 9 of platform deck — but this version replaces the division-based card grid with a domain-first map, which should back-port into the platform deck on its next revision).

**New in this deck:** the seven-stage relationship arc (slides 1, 2, 6); the three-agent trio presentation (slide 5); MIRA role and scenario (slides 7, 8); marketing-grade economics (slide 14).
