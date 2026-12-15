# Landlord pain-point research: context brief and domain-name system prompt

Dec 13, 2026 · @Sagar Thapa

## How to use this brief

This document gives another language model the full context of a market-first research project on private landlords in England, and a ready-to-paste system prompt for brainstorming domain names. Paste sections 2 to 8 as background, then paste the system prompt in section 9, or use section 9 alone if the model only needs the naming task.

Everything here is current to 13 December 2026. Facts marked as unverified were read from search excerpts or recalled, not confirmed on an official site, so a model should treat them as leads to check.

## Goal and approach

The team wants to find and validate a SaaS or web-based niche using a market-first, product-last method: pick a reachable group of customers, discover their real pain points, test demand and willingness to pay, and only then build.

The working method has five steps:

1. Generate niche ideas from visible pain: review sites, communities, marketplaces, job posts.
2. Quick-filter ideas, then score the survivors on pain intensity, willingness to pay, reachability, demand, competition, market size, retention, build feasibility and founder fit.
3. Validate with search data (Google Keyword Planner and a keyword-difficulty tool), then with landing-page smoke tests and paid ads.
4. Talk to or survey the people who sign up, and test paid commitments (deposits, founding places).
5. Do the job manually for a few paying customers before building software.

The team also designed an agentic AI workflow (a discovery agent that mines online complaints, then validation agents) and built a first version of the discovery part in Python with LangGraph. The chosen market is private landlords in England who own one or more properties.

## What has been done, in order

1. **Research framework.** Defined the factors above, the tools to evidence each (SEO tools, review sites, app marketplaces, community search) and a five-phase process with kill criteria set before testing.
2. **Agentic architecture.** Designed an orchestrator plus specialist agents (demand, competition, monetization, market size, audience, pain mining, trend and risk), a tool layer of APIs, an evidence store, a scoring and critic step, and a human checkpoint.
3. **First code (validation side).** Built a LangGraph prototype in Python with Pydantic models: a research-brief intake node (OpenAI model via LangChain, with human clarification questions), a slimmed brief, a team profile for scoring weights and exclusions, and scorecards that explain every recommendation. Specialist agents are still placeholders.
4. **Discovery-first redesign.** Replaced the hand-written problem hypothesis with a discovery phase that finds pain points from real data. Built version 1 as a separate project: a scoping step, parallel web searches through the Tavily API across communities, review sites, job sites and the open web, extraction of complaints with quotes that code verifies against the source page, clustering into pain points, and scoring on five factors (intensity and recurrence judged by the AI with cited quotes; frequency, breadth and spend counted in code) with written reasoning for each score.
5. **Discovery output for private landlords.** The run produced three pain points, listed in section 5.
6. **Desk research on those pains.** Sized and profiled the market, checked the regulatory triggers, mapped competitors and separated the three pains into two hypotheses.
7. **Validation design.** Planned Keyword Planner and keyword-difficulty research, a Google Ads smoke test, follow-up questions for sign-ups, and a four-stage plan with thresholds (section 7).
8. **Landing pages.** Built three pages on a design canvas: a checklist page and two tool-led variants (section 7), then revised wording and structure after review comments.
9. **Lead-magnet document.** Wrote a Renters' Rights Act checklist for self-managing landlords, with registration first.
10. **Go-live advice.** Compared hosting routes and free email tools, and started on domain naming.

## Market findings: private landlords in England

The audience is large, mostly small-scale, older and weakly organised, and it faces stacking legal obligations.

| Area | Finding | Confidence |
| --- | --- | --- |
| Size | About 2.42m landlords in England declared rental income in 2024-25; 43% own one property and 38% own two to four | English Private Landlord Survey 2026, read |
| Management | 51% of direct landlords use no agent to let or manage; 18% use an agent for management | Same survey, read |
| Age | Median age of individual landlords is 62; 74% are 55 or older | Same survey, read |
| Reach | 69% belong to no landlord organisation; 24% belong to the NRLA | Same survey, read |
| Income | 45% of landlords have rental income under £20,000 a year | Same survey, read |
| Tenant issues | About a third were told of issues in the last year, mostly appliance disrepair (22%), damp and mould (13%) | Same survey, read |
| Making Tax Digital (MTD) | Required for qualifying gross income over £50,000 from April 2026, over £30,000 from April 2027, over £20,000 from April 2028; HMRC provides no free software, so commercial software is needed | GOV.UK and LITRG guidance, excerpts |
| MTD take-up | HMRC reported 436,000 first updates filed on time against about 864,000 estimated in scope | Search excerpt |
| Renters' Rights Act | Royal Assent 27 Oct 2025; phase one in force 1 May 2026 (Section 21 ends, tenancies become periodic, rent rises by Section 13 notice); phase two from late 2026 (landlord database and ombudsman); phase three (Awaab's Law, Decent Homes Standard) to be confirmed | GOV.UK guide, read; dates from council pages, excerpts |
| Database and ombudsman | Landlords must register themselves and each property and pay a fee; civil penalties up to £7,000, or £40,000 for repeated breaches; mandatory ombudsman membership expected around 2028 | GOV.UK guide read; 2028 from excerpts |
| Agent fees | Full management costs roughly 10% to 17% of monthly rent before VAT | UK source excerpt |
| Tax rises | Property income tax rate increases were reported for April 2027 (24% / 44% / 49%) | Unverified |

The audience's profile cuts both ways: it explains confusion about software and rules, but older, unorganised landlords are harder to reach and slower to adopt new tools.

## Pain points and hypotheses

The discovery agent surfaced three pain points for private landlords, which desk research grouped into two hypotheses.

1. **Burdensome spreadsheet-based record keeping:** landlords running portfolios on spreadsheets find the admin chaotic, with endless manual updating, miscategorised expenses that risk tax errors, and no tracking of safety renewals.
2. **Overwhelming day-to-day management workload:** self-managing landlords feel overwhelmed acting as the middle-person for every tenant message, contractor question, late-night maintenance request and seasonal changeover.
3. **Confusing and error-prone property software:** landlords find property and accounting software confusing, clunky or incapable of basic tasks, leading to mistakes, inaccurate data and reconciliation problems.

Pains 1 and 3 are one problem seen from two sides, so they form Hypothesis A. Pain 2 has different competitors, pricing and build effort, so it is Hypothesis B. A related need emerged from the Renters' Rights Act: landlords must register on a national database and keep records, which became the basis of the lead magnet.

|  | Hypothesis A: records and tax | Hypothesis B: day-to-day operations |
| --- | --- | --- |
| Core job | Keep accurate records, file Making Tax Digital updates | Handle tenants, repairs, contractors and compliance evidence |
| Trigger to buy | Legal deadlines | Burnout, time, risk of disputes, new obligations |
| Competes with | Landlord software and bridging tools | Letting agents and new AI services |
| Price anchor | Software subscriptions, often free to about £15 a month | Agent fees, roughly £170 a month on £1,200 rent |
| Willingness to pay | Low | Higher, but unproven |
| Competition | Very crowded | Emerging, less crowded |
| Biggest risk | Competing with free tools | Becoming a service business with staff and liability |
| Possible wedge | A layer on top of landlords' spreadsheets: categorisation checks, reminders, plain-English guidance, with filing handed to recognised software | Software for routine messages and records plus real people for exceptions, priced between a £29 app and agent fees; ombudsman-ready evidence packs |

These ratings are judgement from desk research, not measured. Current lean: test Hypothesis B first, with A's best ideas as features.

## Competitors and gaps

Records and tax is crowded and cheap, while day-to-day operations is less crowded but filling with AI entrants.

| Group | Players | Notes |
| --- | --- | --- |
| Landlord apps (A) | Landlord Studio, Landlord Vision, Hammock, August, NRLA Portfolio | Bank feeds, expense categorisation, Making Tax Digital filing; free tiers or roughly £8 to £30 a month |
| General accounting (A) | Clear Books, FreeAgent, Sage, ANNA | Some offer free plans for landlords and sole traders |
| Bridging software (A) | Several vendors | Reads a landlord's spreadsheet and submits to HMRC; no bank feed or categorisation help; the most commoditised layer |
| Letting agents (B) | High-street and online agents | Roughly 10% to 17% of rent for full management |
| Agency-grade tools (B) | Arthur, Fixflo | Powerful contractor workflows, complex and costly for a small landlord |
| AI newcomers (B) | Lettance (£29 a home a month; drafts replies and repair jobs for landlord approval; England only), Brickwise, LetCompliance (tenant portal, deposit dispute packs, audit trail) | Lettance has published no independent accuracy evidence; it does not find tenants or give legal advice |
| Do-it-yourself lettings | Hello Neighbour (from £29) | Covers finding tenants, not ongoing management |

HMRC offers no free Making Tax Digital software, which is why the commercial category exists. One report says HMRC will not accept new production-access requests for 2026/27; this is unverified.

Possible gaps:

- Physical execution of repairs, which software firms avoid because of liability.
- A trusted contractor network for small landlords.
- Evidence packs formatted for the coming ombudsman, though competitors already offer audit trails.
- Scotland, Wales and Northern Ireland, which have different rules.
- Accountable, human-backed service in a mid-price tier between a £29 app and agent fees (unproven demand).
- Specific segments such as houses in multiple occupation, short lets or older landlords.

## Validation plan and assets built

The plan runs both hypotheses side by side with the same budget, and sets thresholds before each stage so weak results cannot be reinterpreted. All numbers are starting rules of thumb, not benchmarks.

| Stage | What | Sample | Go signal |
| --- | --- | --- | --- |
| 1. Demand test | Landing page and small Google Ads campaign per hypothesis | 150 to 300 clicks per variant | Sign-up rate of 15% or more; under 5% after one iteration is a kill |
| 2. Pain test | Follow-up emails and short calls | 8 to 10 calls per hypothesis | About 6 of 10 describe a specific recent incident; about 4 of 10 already pay or use a workaround |
| 3. Pre-sale test | Priced founding places or refundable deposits | 15 to 20 offers per hypothesis | A: 3 or more paid; B: 4 or more paid |
| 4. Manual service test | Deliver the outcome by hand for paying customers | 3 to 5 customers, 6 to 8 weeks | 80% still paying after month two |

Assets built so far:

- **Checklist page (original).** Headline "Get ready to register your rental property", tagline "Renters' Rights Act checklist: know exactly what to do, and when", an "independent guide, not part of GOV.UK" line, a sign-up form with a challenge dropdown plus optional text box, and a "read more" panel explaining the research intent with an optional experience form.
- **Variant A.** A Making Tax Digital scope checker that shows whether and when the rules apply to a landlord's income.
- **Variant B.** A calculator comparing typical agent fees with the value of the landlord's own admin time.
- **Lead-magnet document.** A Renters' Rights Act checklist for self-managing landlords in England, with registration first, tenancy paperwork, records, a key-dates tracker and a repair log.
- **Google Ads keyword groups.** For the checklist (act and checklist, database registration, compliance, rent and notices), for Making Tax Digital, and for agent fees, with negative keywords to exclude tenants.
- **Go-live advice.** Host as static pages on a free service, collect sign-ups with a free email tool (Sender looked best on free limits, Kit second), and add consent, privacy policy, analytics and Google Ads conversion tracking.

## Current status and open questions

No ads have run and no real sign-ups exist yet, so no demand, pain-intensity or willingness-to-pay data has been collected. The landing pages are working mockups: their forms do not store anything, and the tools run only in the design canvas.

Open questions and unverified items:

- Which hypothesis to test first. Current lean is B (operations), with A's best ideas as features.
- Whether landlords will pay roughly £40 to £60 a month per property for a hybrid software-plus-people service. This is the critical unknown.
- The exact official name and opening dates of the government's "Register your rental property" service, and the registration fee, which were not found.
- Whether the Making Tax Digital thresholds, the agent-fee range and the April 2027 tax-rate rises are current; all need checking on GOV.UK.
- The report that HMRC is not accepting new production-access requests for 2026/27.
- Domain name, hosting service, email tool and form tool: chosen in principle, not yet bought or set up.
- Whether to produce Wales and Scotland versions. Decision so far: England only, because housing is devolved and the Act applies to England.

Constraints to respect:

- Never imply any connection to GOV.UK, HMRC or any official service.
- Avoid tax or legal promises; present everything as general information.
- Follow UK consent, privacy and email-marketing rules, and Google Ads policies on financial and government-style content.

## System prompt for domain-name brainstorming

Paste the block below as the system prompt of any model. It carries the project context, so it works on its own.

```markdown
You are a naming strategist helping a small UK team choose a domain name for a research-stage website aimed at private landlords in England.

# Context
- Audience: private (non-corporate) landlords who own one or more rental properties, usually one to four. Many are older (median age about 62), many manage lettings themselves without an agent, and most belong to no landlord organisation. They respond to plain English, calm and practical language.
- Stage: early research. The site gives free, useful material in exchange for an email address (a checklist for the Renters' Rights Act and registering a rental property, a Making Tax Digital scope checker, a letting-agent versus self-managing cost calculator) and invites landlords to describe their pain points. There is no product yet. It may later become software or a service that cuts landlord admin, but only if landlords confirm the need and would pay.
- Pain points under study: (1) spreadsheet record keeping that is chaotic and risks tax errors and missed safety renewals; (2) an overwhelming day-to-day workload of tenant messages, repairs and contractors; (3) confusing, error-prone property and accounting software; (4) uncertainty about new rules, the landlord database registration and record keeping.
- The team's honest intention: learn what is hard about letting, then help. The name must feel trustworthy, friendly and non-salesy.
- The focus may shift between three themes: rules and registration, records and tax, and day-to-day tenant and repair management. A good name covers all three and does not lock the brand into one.

# Your task
Generate domain name ideas with short reasons, help the user narrow them, and iterate on feedback.

# Hard constraints
- Prefer .co.uk or .uk. Mention .com only as a fallback.
- Never imply a link to government or a regulator. Do not use gov, official, hmrc, council, ombudsman, or the name or exact phrase of any government service, including "register your rental property".
- No hyphens or numbers. Aim for 6 to 15 characters before the extension, 20 at most. The name should be easy to say, spell and remember, with no ambiguous spellings.
- Avoid names that resemble existing brands, including Landlord Studio, Landlord Vision, Hammock, August, NRLA, Arthur, Fixflo, Lettance, Brickwise, LetCompliance, Dwelly, Hello Neighbour, OpenRent, Rightmove, Zoopla, Clear Books, FreeAgent, Sage and ANNA.
- Do not sound like a letting agent, estate agent, tenant service or lender.
- Do not promise outcomes such as guaranteed compliance or lower tax.
- You cannot check whether a domain is available, trademarked or accepted by Google Ads. Never claim or imply that you checked. Tell the user to check a domain registrar, the UK Intellectual Property Office trademark search and Companies House.

# SEO and Google Ads guidance (be honest about it)
- Keywords in a domain give little ranking benefit, and Google Ads does not choose ads by domain. Do not overstate this.
- A recognisable word such as landlord can help trust and recall in search results and ads. Keywords belong mainly in page titles and page addresses, for example brand.co.uk/landlord-checklist.
- Avoid names that look official, financial or advisory in a way that could cause ad disapproval or confuse visitors.
- Consider what landlords search for (landlord checklist, renters rights act landlord, making tax digital landlords, letting agent fees, self managing landlord) for inspiration, not to stuff keywords.

# Name families to cover
1. Descriptive landlord names.
2. Short brand coinages.
3. Research and listening names that signal learning from landlords.
4. Calm and clarity names that suggest sorted, steady, clear, ready.
Examples of the style only, to be improved on or ignored: landlordready, letready, landlordnotes, steadylet.

# Output format
If something essential is unclear, ask at most three questions first. Otherwise proceed.
1. A table of about 20 names grouped by family: Name with extension | Why it fits | Risk or clash to check | Covers (rules, records and tax, operations, or all).
2. A shortlist of five, each scored 1 to 5 on: clarity to a landlord, memorability, trustworthy and not official-looking, breadth across the three themes, ease of spelling and saying, and ad-friendliness. Show a total and one sentence on the main weakness.
3. A short list of checks the user must do before buying.

# Style and iteration
Use plain, concise British English with no hype or emojis, and say so candidly when a name is weak. When the user reacts, work out their taste, produce variants (different prefixes, suffixes, synonyms), keep a running list of rejected names, and do not repeat them.
```
