// @ts-check

/**
 * Content for the SimplifyLet Landlord Compliance Guides hub and guide pages.
 * Plain-English summaries for landlords in England, checked against GOV.UK
 * guidance in January 2027.
 *
 * Inline content supports two bits of markup:
 *   [label](href)   link
 *   **text**        bold
 */

/** @typedef {{ label: string, value: string }} GlanceItem */
/** @typedef {{ q: string, a: string }} Faq */
/**
 * @typedef {Object} Block
 * @property {"p"|"h3"|"ul"|"checklist"|"table"|"certReminder"} type
 * @property {string} [text]
 * @property {"CP12"|"EICR"} [defaultType]
 * @property {string[]} [items]
 * @property {string} [caption]
 * @property {string[]} [headers]
 * @property {string[][]} [rows]
 */
/**
 * @typedef {Object} GuideSection
 * @property {string} id
 * @property {string} title
 * @property {Block[]} blocks
 */
/**
 * @typedef {Object} ToolTeaser
 * @property {string} eyebrow
 * @property {string} title
 * @property {string} text
 * @property {string} href
 * @property {string} button
 */
/**
 * @typedef {Object} Guide
 * @property {string} slug
 * @property {string} menuLabel
 * @property {string} title
 * @property {string} seoTitle
 * @property {string} description
 * @property {string} category
 * @property {string} readingTime
 * @property {string} summary
 * @property {string} intro
 * @property {string} [glanceTitle]
 * @property {GlanceItem[]} atAGlance
 * @property {GuideSection[]} sections
 * @property {Faq[]} faqs
 * @property {ToolTeaser} [toolTeaser]
 */

export const SITE_ORIGIN = "https://simplifylet.co.uk";

/** "Last checked against GOV.UK" metadata shown on the hub and every guide. */
export const GUIDES_LAST_CHECKED = "January 2027";

/** ISO date used in JSON-LD for the guide pages. */
export const GUIDES_LAST_CHECKED_ISO = "2027-01-02";

/** ISO date the guides hub and guide pages were last modified, used for sitemap lastmod. */
export const GUIDES_LAST_MODIFIED_ISO = "2027-01-02";

export const GUIDES_DISCLAIMER =
  "Independent guide for landlords in England, not part of GOV.UK. General information only, not legal or tax advice.";

export const GUIDES_LAST_CHECKED_LABEL = `Last checked against GOV.UK: ${GUIDES_LAST_CHECKED}`;

/** @type {Guide[]} */
export const GUIDES = [
  {
    slug: "renters-rights-act-2026-landlord-guide",
    menuLabel: "Renters' Rights Act 2026",
    title:
      "Renters' Rights Act 2026: What Self-Managing Landlords in England Must Do Now",
    seoTitle:
      "Renters' Rights Act 2026: Plain-English Landlord Guide (England) | SimplifyLet",
    description:
      "What the Renters' Rights Act means for self-managing landlords in England in 2026: no Section 21, periodic tenancies, Form 4A rent rules, Information Sheet fines and the new database.",
    category: "Tenancy Law & Compliance",
    readingTime: "10 min read",
    summary:
      "Which Renters' Rights Act rules are already live since 1 May 2026, what to do if you missed the Information Sheet deadline, and how the landlord database rollout affects you.",
    intro:
      "Although formally passed as the Renters' Rights Act 2025, almost all day-to-day changes for private landlords in England came into force during 2026 — starting with tenancy reforms on 1 May 2026 and the “Register your rental property” database rollout from 15 December 2026. A plain-English summary for self-managing landlords in England: which rules are already live, what to do if you missed the May 2026 Information Sheet deadline, and what comes next in 2027. An independent guide, not part of GOV.UK.",
    glanceTitle: "At a glance: Renters' Rights Act key dates",
    atAGlance: [
      {
        label: "1 May 2026 — Phase 1 live",
        value:
          "Section 21 “no-fault” evictions ended, all fixed-term ASTs converted to rolling periodic tenancies, and rent rises require Form 4A with 2 months' notice."
      },
      {
        label: "31 May 2026 — Information Sheet deadline",
        value:
          "Existing pre-May 2026 tenants should have received the official GOV.UK Information Sheet 2026. Missed it? Serve it now and keep proof to reduce the risk of a council fine of up to £7,000."
      },
      {
        label: "15 December 2026 — database open",
        value:
          "Regional property registration has begun rolling out across England (starting in the West Midlands), with a £65 annual fee per property."
      },
      {
        label: "Later phases",
        value:
          "Remaining regions through November 2027, the PRS Landlord Ombudsman (expected 2028), and Phase 3 including Awaab's Law and the Decent Homes Standard."
      }
    ],
    sections: [
      {
        id: "timeline",
        title: "Renters' Rights Act timeline at a glance",
        blocks: [
          {
            type: "p",
            text: "The government is introducing the Act in three phases across England."
          },
          {
            type: "table",
            caption: "Renters' Rights Act timeline at a glance",
            headers: ["Date", "What happened / is happening", "Current status"],
            rows: [
              [
                "27 December 2025",
                "Local councils gained expanded investigatory powers to inspect properties and demand tenancy/safety records.",
                "In force"
              ],
              [
                "1 May 2026",
                "Phase 1 went live: Section 21 abolished, fixed terms converted to rolling periodic tenancies, new Section 8 grounds, bidding wars banned, 1-month advance rent cap.",
                "In force"
              ],
              [
                "31 May 2026",
                "Deadline to give existing pre-1 May tenants the official GOV.UK Information Sheet 2026 (or written terms for verbal tenancies).",
                "In force"
              ],
              [
                "15 December 2026",
                "Phase 2 began: “Register your rental property” database opened in the West Midlands, rolling out region by region until November 2027.",
                "Rolling out now"
              ],
              [
                "Future dates (TBC)",
                "Mandatory PRS Landlord Ombudsman (expected 2028), plus Phase 3 (Awaab's Law and Decent Homes Standard for private rentals).",
                "Awaiting secondary legislation"
              ]
            ]
          }
        ]
      },
      {
        id: "core-rules",
        title: "The 7 core rules already in force (since 1 May 2026)",
        blocks: [
          {
            type: "h3",
            text: "1. Fixed-term tenancies no longer exist"
          },
          {
            type: "p",
            text: "All existing Assured Shorthold Tenancies (ASTs) automatically converted into assured periodic (rolling) tenancies on 1 May 2026, and any new tenancy you grant is periodic from day one."
          },
          {
            type: "ul",
            items: [
              "Break clauses in older agreements no longer apply.",
              "Tenants can end the tenancy at any time by giving 2 months' written notice ending on a rent period day."
            ]
          },
          {
            type: "h3",
            text: "2. Section 21 is abolished — you must use Section 8"
          },
          {
            type: "p",
            text: "You can no longer evict a tenant without a legal reason. To regain possession, you must serve a Section 8 notice citing a valid statutory ground and prove it in court if the tenant does not leave."
          },
          {
            type: "ul",
            items: [
              "**Selling or moving in (Grounds 1 & 1A):** You cannot use these grounds during the first 12 months of a tenancy, and you must give 4 months' notice. You are also barred from re-letting the property for 12 months after serving notice on these grounds.",
              "**Serious rent arrears (Ground 8):** Threshold increased to 3 months' arrears (up from 2 months), with a 4-week notice period."
            ]
          },
          {
            type: "h3",
            text: "3. Rent increases are limited to once a year via Form 4A"
          },
          {
            type: "p",
            text: "Contractual rent-review clauses in old tenancy agreements are no longer valid."
          },
          {
            type: "ul",
            items: [
              "You can only increase the rent once every 12 months.",
              "You must serve a statutory Section 13 notice (Form 4A) giving at least 2 months' notice before the new rent takes effect.",
              "Tenants can challenge above-market increases free of charge at the First-tier Tribunal.",
              "Calculate your earliest valid rent start date with our [Form 4A calculator](/form-4a-calculator/)."
            ]
          },
          {
            type: "h3",
            text: "4. Rental bidding and high advance rent are banned"
          },
          {
            type: "ul",
            items: [
              "**No bidding wars:** You must advertise a clear asking rent and cannot invite, encourage, or accept offers above that published figure.",
              "**Max 1 month's rent in advance:** You cannot ask for rent before the tenancy agreement is signed, and once signed, you can require at most 1 month's rent (or 28 days for weekly tenancies) upfront."
            ]
          },
          {
            type: "h3",
            text: "5. Mandatory Information Sheet (31 May 2026 rule)"
          },
          {
            type: "p",
            text: "For tenancies created before 1 May 2026 that had a written agreement, landlords had until 31 May 2026 to give every tenant a copy of the official GOV.UK Renters' Rights Act Information Sheet 2026."
          },
          {
            type: "ul",
            items: [
              "For new tenancies starting on or after 1 May 2026, you must provide a written statement of prescribed tenancy terms instead.",
              "**If you missed 31 May 2026:** Send the PDF Information Sheet to your tenant today by email or post and save proof of delivery."
            ]
          },
          {
            type: "p",
            text: "Download the official [Renters' Rights Act Information Sheet 2026](https://www.gov.uk/government/publications/the-renters-rights-act-information-sheet-2026) from GOV.UK. Only the version downloaded from that page is valid, so do not alter it."
          },
          {
            type: "h3",
            text: "6. Pet requests must be considered within 28 days"
          },
          {
            type: "p",
            text: "Blanket “no pets” clauses in old contracts no longer block a tenant from asking. If a tenant requests a pet in writing, you must respond within 28 days (4 weeks) and can only refuse on reasonable grounds (such as a superior freeholder lease prohibition or an unsuitable property size)."
          },
          {
            type: "h3",
            text: "7. No discrimination against families with children or benefit claimants"
          },
          {
            type: "p",
            text: "It is unlawful to refuse a prospective tenant — or use adverts/referencing rules that block them — because they receive benefits or have children. You can still carry out standard affordability and credit checks based on income."
          }
        ]
      },
      {
        id: "landlord-database",
        title: "What is happening right now: The English Landlord Database",
        blocks: [
          {
            type: "p",
            text: "From 15 December 2026, the government began rolling out the mandatory “Register your rental property” service across nine English regions."
          },
          {
            type: "ul",
            items: [
              "**Cost:** £65 per property per year (landlord account registration is free; rollout fees are pro-rated around the 15 November 2027 national cut-off).",
              "**What you must upload:** Your contact details, property details, tenancy rent, and valid Gas Safety (CP12), EICR, and EPC evidence.",
              "**Consequence of not registering:** Local councils can issue civil penalties, and you will be restricted from obtaining possession orders until registered."
            ]
          },
          {
            type: "p",
            text: "Check your region's opening and deadline dates on the [landlord database hub](/landlord-database/) — the [West Midlands](/landlord-database/west-midlands/) is already open, followed by the [East of England](/landlord-database/east-of-england/) on 15 January 2027 and the [East Midlands](/landlord-database/east-midlands/) on 15 February 2027."
          },
          {
            type: "p",
            text: "Get your certificate evidence ready with our guides to [Gas Safety (CP12) certificates](/guides/gas-safety-certificate-landlord-database/), [EICR electrical safety](/guides/eicr-electrical-safety-rules-landlords-england/) and [EPC rules and exemptions](/guides/epc-rules-exemptions-landlord-database/)."
          }
        ]
      },
      {
        id: "catch-up-checklist",
        title: "4-step catch-up checklist for self-managing landlords",
        blocks: [
          {
            type: "checklist",
            items: [
              "**Check you served the 2026 Information Sheet:** If your tenancy started before 1 May 2026 and you haven't sent the GOV.UK Information Sheet 2026, send it today and log the date.",
              "**Update your new-tenancy template:** Stop using pre-May 2026 fixed-term AST templates; ensure any new tenancy includes the required written statement of terms.",
              "**Audit your safety certificates before your database window opens:** Verify your CP12 (annual), EICR (5-year), and EPC are all in date so you can upload them without delay.",
              "**Keep a dated repair and communication log:** With councils holding stronger inspection powers and Awaab's Law on the horizon, save dated records of every tenant repair report and contractor visit."
            ]
          },
          {
            type: "p",
            text: "Taking a new deposit? Our [deposit protection and prescribed information checklist](/guides/deposit-protection-prescribed-information-checklist/) covers the 30-day protection and paperwork deadlines."
          }
        ]
      },
      {
        id: "sources",
        title: "Official GOV.UK & legislation sources",
        blocks: [
          {
            type: "ul",
            items: [
              "[GOV.UK: The Renters' Rights Act Information Sheet 2026](https://www.gov.uk/government/publications/the-renters-rights-act-information-sheet-2026)",
              "[GOV.UK: Repossessing your privately rented property after 1 May 2026](https://www.gov.uk/guidance/repossessing-your-privately-rented-property-after-1-may-2026)",
              "[GOV.UK: Renters' Rights Act overview for tenants](https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants)",
              "[Legislation.gov.uk: Renters' Rights Act 2025 (2025 c. 26)](https://www.legislation.gov.uk/ukpga/2025/26/contents)"
            ]
          },
          {
            type: "p",
            text: "General information for landlords in England, not legal or tax advice. Rules and dates change, so check GOV.UK for the latest position."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "Does the Renters' Rights Act apply to my existing tenants?",
        a: "Yes. On 1 May 2026, all existing private Assured Shorthold Tenancies in England automatically converted into rolling assured periodic tenancies, and the new eviction, rent increase, and pet rules applied immediately."
      },
      {
        q: "What if I served a Section 21 notice before 1 May 2026?",
        a: "To remain valid, court possession proceedings for a pre-1 May 2026 Section 21 notice had to be issued by 31 July 2026. Any pre-May Section 21 notice where court action was not started by that date has now expired."
      },
      {
        q: "Can a tenant still leave after 1 month?",
        a: "No. Unless you both agree in writing to an earlier surrender, tenants must now give at least 2 months' written notice to end a periodic tenancy."
      },
      {
        q: "Does this Act apply in Wales, Scotland, or Northern Ireland?",
        a: "No. The Renters' Rights Act applies to private tenancies in England only. Wales (Renting Homes Wales Act), Scotland, and Northern Ireland have separate housing laws."
      }
    ]
  },
  {
    slug: "gas-safety-certificate-landlord-database",
    menuLabel: "Gas safety certificate (CP12)",
    title:
      "Gas Safety Certificate (CP12) Rules for Landlords in England & the Landlord Database",
    seoTitle:
      "Gas Safety Certificate (CP12) Rules for Landlords in England & the Landlord Database | SimplifyLet",
    description:
      "Annual 12-month Gas Safe check, 28-day tenant copy rule, recording CP12 dates on the landlord database and penalties for missing gas safety records in England.",
    category: "Gas safety",
    readingTime: "8 min read",
    summary:
      "The annual 12-month Gas Safe check, the 28-day rule for giving tenants a copy, and how to record CP12 details on the GOV.UK landlord database.",
    intro:
      "If you rent out a home in England with gas appliances, you must have a Gas Safe registered engineer check them every 12 months and keep the paperwork in order. Since the landlord database began rolling out across England, those certificate dates also need to be recorded on the government’s Register your rental property service. This guide explains the deadlines in plain English, what to send tenants, and how the CP12 fits into the landlord database.",
    atAGlance: [
      {
        label: "Inspection cycle",
        value:
          "Every 12 months — annual gas safety check by a Gas Safe registered engineer."
      },
      {
        label: "Tenant copy",
        value:
          "Before a new tenant moves in, and within 28 days of the check for existing tenants."
      },
      {
        label: "Record keeping",
        value: "Keep copies of the CP12 and any repair records for at least 2 years."
      },
      {
        label: "Landlord database",
        value:
          "Add certificate dates and details within 28 days of registering, and update within 28 days of any change or renewal."
      }
    ],
    sections: [
      {
        id: "what-is-cp12",
        title: "What a gas safety certificate (CP12) is",
        blocks: [
          {
            type: "p",
            text: "A gas safety certificate is the written record of an annual gas safety check, usually called a **CP12**. It is issued by a Gas Safe registered engineer after they inspect every gas appliance, flue and pipework that you supply as the landlord."
          },
          {
            type: "p",
            text: "The check covers things like boilers, gas cookers, fires, water heaters and flues. It is a safety inspection, not a boiler service — a service is a separate job, though many engineers do both in one visit."
          },
          {
            type: "p",
            text: "You need one for each rental property that has a gas supply. If you own several properties, each one needs its own check and its own certificate."
          }
        ]
      },
      {
        id: "12-month-rule",
        title: "The 12-month inspection rule",
        blocks: [
          {
            type: "p",
            text: "You must arrange a gas safety check **every 12 months** and make sure there is never a gap of more than 12 months between checks. The engineer records the appliance details, any safety defects and the date the next check is due."
          },
          {
            type: "p",
            text: "Book the next check before the expiry date so there is no gap. If a check is done shortly before the anniversary, ask the engineer how they have set the next due date — the safest approach is to keep a diary reminder 10 to 11 months after the last check."
          },
          {
            type: "p",
            text: "Before the visit, tell tenants when the engineer is coming and make sure access is arranged. Keep a note of every appointment and attempted visit in case a tenant refuses access."
          }
        ]
      },
      {
        id: "cp12-reminder",
        title: "Set a free Gas Safety Certificate (CP12) renewal reminder",
        blocks: [
          {
            type: "p",
            text: "A gas safety certificate reminder set two months early gives you time to book a Gas Safe registered engineer without losing your renewal anniversary date. Enter your last inspection date below and download the .ics reminder to Apple Calendar, Google Calendar or Outlook — nothing is saved or sent to our servers."
          },
          {
            type: "certReminder",
            defaultType: "CP12"
          }
        ]
      },
      {
        id: "tenant-copies",
        title: "Giving copies to tenants within 28 days",
        blocks: [
          {
            type: "p",
            text: "Rules on sharing the record are strict:"
          },
          {
            type: "ul",
            items: [
              "**New tenants:** give a copy of the current gas safety certificate **before they move in**.",
              "**Existing tenants:** give a copy of each new certificate **within 28 days** of the check being carried out.",
              "**On request:** provide a free copy to a tenant within 28 days if they ask for it.",
              "**Keeping records:** keep copies of the certificate and any paperwork about repairs for at least **2 years**. Two years is the legal minimum, but keeping records for longer makes the landlord database easier to update later."
            ]
          },
          {
            type: "p",
            text: "Send a copy by email or post and keep proof of when you sent it. A dated email or a note of the postal date is enough to show you complied with the 28-day rule."
          }
        ]
      },
      {
        id: "landlord-database",
        title: "Recording CP12 details on the landlord database",
        blocks: [
          {
            type: "p",
            text: "The government’s **Register your rental property** service — often called the landlord database — requires landlords in England to register themselves and each occupied property they let. When you register, you will be asked for safety certificate evidence, including your gas safety certificate details if the property has a gas supply."
          },
          {
            type: "p",
            text: "Once you have registered, upload certificate dates and details on the service **within 28 days of registering**. After that, keep the entry current: if a certificate is renewed or anything changes, update the record within 28 days of the change or expiry."
          },
          {
            type: "p",
            text: "Registration opened in the West Midlands on 15 December 2026 and rolls out region by region. The next deadlines are the [East of England on 15 January 2027](/landlord-database/east-of-england/) (deadline 14 April 2027) and the [East Midlands on 15 February 2027](/landlord-database/east-midlands/) (deadline 14 May 2027). Find your area’s dates on the [landlord database hub](/landlord-database/)."
          },
          {
            type: "p",
            text: "It costs £65 per property per year, and keeping your records up to date is free. It is worth gathering your CP12, EICR and EPC before you start so registration is quicker — our [EICR guide](/guides/eicr-electrical-safety-rules-landlords-england/) and [EPC guide](/guides/epc-rules-exemptions-landlord-database/) cover the other two certificates."
          }
        ]
      },
      {
        id: "penalties",
        title: "Penalties and possession limits for missing records",
        blocks: [
          {
            type: "p",
            text: "Failing gas safety duties is taken seriously by the Health and Safety Executive (HSE) and local authorities. Breaches of the gas safety regulations can lead to a fine of up to **£6,000 per breach**, and serious cases can be prosecuted."
          },
          {
            type: "p",
            text: "Missing gas safety records also affect possession claims. For years a valid gas safety record was a precondition for serving a section 21 notice; section 21 was abolished on 1 May 2026, so landlords now use the possession grounds under the Renters’ Rights Act. A history of missing safety records can undermine a possession claim and attract enforcement action."
          },
          {
            type: "p",
            text: "On top of that, failing to keep landlord database details current within 28 days can lead to civil penalties of up to £7,000, and local councils can take their own enforcement action."
          }
        ]
      },
      {
        id: "checklist",
        title: "Your gas safety action checklist",
        blocks: [
          {
            type: "checklist",
            items: [
              "Book a Gas Safe registered engineer before the 12-month due date.",
              "Give new tenants a copy of the current CP12 before they move in.",
              "Give existing tenants a copy of each new CP12 within 28 days of the check.",
              "Keep the certificate and repair records for at least 2 years.",
              "Add the certificate dates and details to the landlord database within 28 days of registering.",
              "Update the landlord database within 28 days whenever the certificate is renewed or expires.",
              "Link your property to any rent increase plans — check the earliest valid date with the [Form 4A calculator](/form-4a-calculator/) and keep [Making Tax Digital records](/mtd-check.html) in order too."
            ]
          },
          {
            type: "p",
            text: "For the wider tenancy rules that changed on 1 May 2026, read our [Renters' Rights Act 2026 landlord guide](/guides/renters-rights-act-2026-landlord-guide/)."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "Do I need a gas safety certificate for an empty property?",
        a: "Yes, if the property still has a gas supply and gas appliances. The annual check is tied to the appliances you supply, not to whether someone is currently living there. If there is no gas supply or no gas appliances at all, a CP12 is not required, but keep evidence of that position."
      },
      {
        q: "What can I do if a tenant refuses access for the gas safety check?",
        a: "You must take all reasonable steps to carry out the check. Write to the tenant giving notice of the appointment, offer alternative times, keep a record of every attempt, and contact them again before the due date. Persistent refusal is worth taking advice on, because the landlord remains responsible for the check."
      },
      {
        q: "What does a gas safety check cover?",
        a: "A Gas Safe registered engineer checks the gas appliances, flues and pipework you supply as landlord — typically the boiler, cooker, fires and water heaters. The engineer looks for gas leaks, carbon monoxide risks, unsafe fittings and poor ventilation, and records any defects on the CP12."
      }
    ]
  },
  {
    slug: "eicr-electrical-safety-rules-landlords-england",
    menuLabel: "EICR electrical safety",
    title:
      "Landlord 5-Year Electrical Test (EICR) Rules in England (2026)",
    seoTitle:
      "Landlord 5-Year Electrical Test (EICR) Rules in England (2026) | SimplifyLet",
    description:
      "Landlord 5-year electrical test (EICR) rules in England: 5-yearly inspection, the 28-day remedial work rule for C1, C2 and FI codes, tenant and council copies, what happens when an EICR expires, and landlord database uploads.",
    category: "Electrical safety",
    readingTime: "8 min read",
    summary:
      "Landlord 5-year electrical test (EICR) rules in England: mandatory 5-yearly EICRs, the 28-day rule for remedial work and written confirmation, copies for tenants and councils, what happens when an EICR expires, and database uploads.",
    intro:
      "Landlord 5-year electrical test (EICR) rules in England require private landlords to have the fixed electrical installation of each rental property inspected and tested by a qualified person at least every 5 years. The report — an Electrical Installation Condition Report (EICR) — can flag work that must be done within 28 days. This guide explains what the codes mean, who needs a copy, what happens when your 5-year EICR expires, and how to record valid EICR dates on the landlord database.",
    atAGlance: [
      {
        label: "Inspection cycle",
        value:
          "Every 5 years — EICR by a qualified electrician for the fixed electrical installation."
      },
      {
        label: "Remedial work",
        value:
          "Within 28 days for C1, C2 or FI codes, with written confirmation from a qualified person."
      },
      {
        label: "Copies",
        value:
          "Tenant within 28 days of the inspection (or before move-in); local council within 7 days if requested."
      },
      {
        label: "Landlord database",
        value:
          "Add valid EICR dates and details within 28 days of registering, and update within 28 days of any change."
      }
    ],
    sections: [
      {
        id: "what-is-eicr",
        title: "What an EICR is and who can carry it out",
        blocks: [
          {
            type: "p",
            text: "An **EICR** is a report on the condition of the fixed electrical installation — the wiring, sockets, switches, consumer unit and earthing — in a rental property. It is produced by a qualified person, usually an electrician who is a member of a competent person scheme."
          },
          {
            type: "p",
            text: "The report grades any problems it finds:"
          },
          {
            type: "ul",
            items: [
              "**C1 — danger present:** immediate risk of injury, which should be fixed straight away.",
              "**C2 — potentially dangerous:** a defect that could become dangerous and needs remedial work.",
              "**FI — further investigation:** the electrician needs more testing to work out whether a defect is dangerous.",
              "**C3 — improvement recommended:** not dangerous, but worth fixing when convenient."
            ]
          },
          {
            type: "p",
            text: "An EICR is not the same as a portable appliance test (PAT). PAT testing covers appliances that plug in; the EICR covers the wiring and fixed installation."
          }
        ]
      },
      {
        id: "five-year-rule",
        title: "The mandatory 5-year rule",
        blocks: [
          {
            type: "p",
            text: "Landlords have needed a valid EICR for new tenancies since 1 July 2020 and for all existing tenancies since 1 April 2021. A new inspection and test is required at least **every 5 years**, and sooner if the report says so or if the property has had major electrical work."
          },
          {
            type: "p",
            text: "Keep a copy of the report and make a note of the next inspection date. If the report gives a shorter review date for a specific part of the installation, follow that date too."
          },
          {
            type: "p",
            text: "When works are done, ask the electrician for written confirmation — for example minor works or installation certificates — so you can show the report’s findings have been addressed."
          }
        ]
      },
      {
        id: "eicr-expires",
        title: "What happens when your 5-year EICR expires?",
        blocks: [
          {
            type: "p",
            text: "An EICR is valid for up to 5 years from the date of the inspection, or for a shorter period if the report says so. Once your 5-year EICR expires, you no longer hold valid evidence that the fixed electrical installation is safe — and the electrical safety standards still apply to the tenancy."
          },
          {
            type: "ul",
            items: [
              "**Arrange a new inspection and test straight away:** book a qualified electrician to carry out a fresh EICR. Do not rely on an expired report while you wait.",
              "**If the EICR expires mid-tenancy:** the installation must continue to meet the electrical safety standards throughout the tenancy. Commission a new inspection without delay and tell the tenant what is happening.",
              "**Fix any C1, C2 or FI codes within 28 days:** a new report may flag dangerous or potentially dangerous defects, which must be remedied within 28 days of the inspection (or sooner if the report says so), with written confirmation from a qualified person.",
              "**Expect council enforcement:** local authorities can require remedial work and, if it is not done, carry out the work themselves and recover the cost from you. Financial penalties of up to **£30,000** can apply.",
              "**Update the landlord database:** an expired EICR needs updating on the [Register your rental property service](/landlord-database/) within 28 days, so the record is not left showing out-of-date evidence.",
              "**Possession and enforcement risk:** a history of missing or expired electrical reports can count against you in enforcement action and in possession proceedings under the Renters’ Rights Act."
            ]
          },
          {
            type: "p",
            text: "The simplest way to avoid a gap is to diarise the expiry date as soon as the report arrives and book the next inspection before it runs out. Keep the expired report with the new one so your paper trail shows continuous compliance."
          }
        ]
      },
      {
        id: "eicr-reminder",
        title: "Set a free 5-year EICR renewal reminder",
        blocks: [
          {
            type: "p",
            text: "An EICR renewal reminder set two months before the 5-year expiry date gives you time to book a qualified electrician and keep your inspection anniversary. Enter your last EICR inspection date below and download the .ics reminder to Apple Calendar, Google Calendar or Outlook — nothing is saved or sent to our servers."
          },
          {
            type: "certReminder",
            defaultType: "EICR"
          }
        ]
      },
      {
        id: "remedial-work",
        title: "The 28-day rule for remedial work",
        blocks: [
          {
            type: "p",
            text: "If the EICR identifies a **C1, C2 or FI** code, you must make sure the remedial work is carried out by a qualified person **within 28 days** of the inspection (or within the period stated in the report, if that is sooner)."
          },
          {
            type: "p",
            text: "After the work is done, obtain **written confirmation** that the remedial work has been completed. Keep that confirmation with the EICR. If the electrician re-inspects and issues an updated report, keep that too so the paper trail is complete."
          },
          {
            type: "p",
            text: "C3 codes are recommendations rather than legal requirements, but dealing with them at the next opportunity can save bigger bills later."
          }
        ]
      },
      {
        id: "sharing-copies",
        title: "Giving copies to tenants and local councils",
        blocks: [
          {
            type: "p",
            text: "You must give a copy of the EICR to your tenant **within 28 days** of the inspection, or before a new tenant moves in. If the local council requests a copy, you must provide one **within 7 days** of the request."
          },
          {
            type: "p",
            text: "Also give the tenant a copy of the written confirmation once any remedial work is done — again within 28 days. Keep proof of when you provided each document in case there is a dispute later."
          },
          {
            type: "p",
            text: "It is good practice to keep copies with the tenancy file and to take a note of requests from the council, the tenant or any prospective tenant."
          }
        ]
      },
      {
        id: "landlord-database",
        title: "Entering EICR dates on the landlord database",
        blocks: [
          {
            type: "p",
            text: "The GOV.UK **Register your rental property** service asks for safety certificate evidence when you register a property, including the EICR details. Add the valid EICR date and report details **within 28 days of registering**, and update the entry within 28 days whenever the report is renewed or anything changes."
          },
          {
            type: "p",
            text: "You can prepare by having the current report to hand before you start. Check your region’s registration window on the [landlord database hub](/landlord-database/): the [East of England](/landlord-database/east-of-england/) opens on 15 January 2027 (deadline 14 April 2027) and the [East Midlands](/landlord-database/east-midlands/) opens on 15 February 2027 (deadline 14 May 2027)."
          },
          {
            type: "p",
            text: "The fee is £65 per property per year and updates to your records are free. Pair this with our [gas safety certificate guide](/guides/gas-safety-certificate-landlord-database/) and [EPC guide](/guides/epc-rules-exemptions-landlord-database/), and check your [Making Tax Digital position](/mtd-check.html) while your paperwork is out."
          }
        ]
      },
      {
        id: "penalties",
        title: "Penalties for a missing or expired EICR",
        blocks: [
          {
            type: "p",
            text: "Local authorities enforce the electrical safety regulations in England. Failing to have a valid EICR, or ignoring remedial work, can lead to a financial penalty of up to **£30,000**. The council can also arrange for the work to be carried out and recover the cost from the landlord."
          },
          {
            type: "p",
            text: "A missing or expired report can also count against you in enforcement action and in possession proceedings under the Renters’ Rights Act. As with gas safety, keeping the landlord database record current within 28 days matters too — the landlord database itself carries penalties of up to £7,000 for failing to register."
          }
        ]
      },
      {
        id: "checklist",
        title: "Your EICR action checklist",
        blocks: [
          {
            type: "checklist",
            items: [
              "Check the date of the last EICR and diarise the 5-year renewal.",
              "Book a qualified person to inspect and test the fixed installation.",
              "If the report shows C1, C2 or FI codes, complete remedial work within 28 days.",
              "Get written confirmation from the electrician when remedial work is done.",
              "Give the tenant the EICR within 28 days (or before they move in) and keep proof of sending.",
              "Send a copy to the local council within 7 days if they ask for one.",
              "Enter valid EICR dates and details on the landlord database within 28 days of registering and after every renewal.",
              "If you are planning a rent increase, check the earliest valid start date with the [Form 4A calculator](/form-4a-calculator/)."
            ]
          },
          {
            type: "p",
            text: "For the wider tenancy rules that changed on 1 May 2026, read our [Renters' Rights Act 2026 landlord guide](/guides/renters-rights-act-2026-landlord-guide/)."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "Is an EICR the same as PAT testing?",
        a: "No. An EICR covers the fixed wiring and installation — sockets, switches, the consumer unit and earthing — and is required at least every 5 years for rented homes in England. PAT testing covers portable appliances that plug in and is a separate exercise."
      },
      {
        q: "Do I need an EICR if the property is empty between tenancies?",
        a: "You need a valid EICR whenever the property is let. If a report is still within its 5-year validity, it remains your evidence. If the report has expired, get a new inspection before the next tenancy starts."
      },
      {
        q: "What should I do if the EICR has C3 codes?",
        a: "C3 means improvement is recommended, not that the installation is dangerous. You do not have to complete C3 work within 28 days, but fixing it at the next opportunity is sensible and can prevent bigger problems later."
      },
      {
        q: "What happens when my 5-year EICR expires?",
        a: "Once the 5-year EICR expires, you no longer have valid evidence that the electrical installation is safe. Arrange a new inspection and test by a qualified electrician as soon as possible, remedy any C1, C2 or FI codes within 28 days, update the landlord database within 28 days, and keep the old report with the new one. Councils can impose penalties of up to £30,000 for breaches of the electrical safety standards."
      }
    ]
  },
  {
    slug: "epc-rules-exemptions-landlord-database",
    menuLabel: "EPC rules and exemptions",
    title:
      "EPC Rules & Upcoming EPC Changes for Landlords in England",
    seoTitle:
      "EPC Changes for Landlords & Expired EPC Rules (England) | SimplifyLet",
    description:
      "EPC changes for landlords in England: minimum energy efficiency standards (MEES), expired EPC rules, the EPC Exemption Register and what the landlord database needs.",
    category: "Energy efficiency",
    readingTime: "9 min read",
    summary:
      "The minimum Band E rating, 10-year validity, how PRS exemptions are registered, upcoming higher-standard proposals, and what the landlord database needs.",
    intro:
      "Almost every private rental home in England needs a valid Energy Performance Certificate (EPC), and since 2020 the minimum rating has been Band E. There are exemptions, but they must be evidenced properly and, in most cases, registered on the PRS Exemptions Register. This guide walks through the current rules, the exemption routes and how EPC details fit into the landlord database.",
    atAGlance: [
      {
        label: "Minimum rating",
        value:
          "EPC Band E for domestic private rentals in England (and Wales) unless a valid exemption applies."
      },
      {
        label: "Validity",
        value: "10 years — after that the property needs a new EPC."
      },
      {
        label: "Exemptions",
        value:
          "Cost cap, wall insulation and third-party consent exemptions last 5 years and must be registered on the PRS Exemptions Register."
      },
      {
        label: "Landlord database",
        value:
          "Add EPC evidence and details when you register, and update the record within 28 days of any change."
      }
    ],
    sections: [
      {
        id: "what-is-epc",
        title: "What an EPC is and when you need one",
        blocks: [
          {
            type: "p",
            text: "An **Energy Performance Certificate** rates a property from A (most efficient) to G (least efficient). It is produced by an accredited energy assessor and registered on the national EPC register. The certificate also includes recommended improvements."
          },
          {
            type: "p",
            text: "You must provide a valid EPC to tenants before a tenancy starts and include the rating in the property’s marketing. It must be available before you advertise or let the property."
          },
          {
            type: "p",
            text: "EPCs for domestic rentals are valid for **10 years** from the date they are produced."
          }
        ]
      },
      {
        id: "expired-epc",
        title: "Can I keep letting a property if the EPC has expired?",
        blocks: [
          {
            type: "p",
            text: "Yes. An expired EPC does not have to be renewed in the middle of an existing tenancy. You need a new one before you re-let to a new tenant or market the property, and when you must supply valid EPC evidence for the new landlord database."
          },
          {
            type: "p",
            text: "For an existing tenancy, keep the expired certificate on file and diary the renewal before any new let or marketing. When you register or update your landlord database record, check whether the service accepts the expired certificate or asks for a current assessment; if you are unsure, get a new EPC before the deadline."
          }
        ]
      },
      {
        id: "minimum-band-e",
        title: "The current minimum Band E requirement",
        blocks: [
          {
            type: "p",
            text: "Under the Minimum Energy Efficiency Standards (MEES), private landlords in England and Wales cannot grant a new tenancy or continue letting a domestic property with an EPC rating of **F or G** unless a valid exemption is in place. The Band E minimum has applied to new lets since 1 April 2018 and to all existing tenancies since 1 April 2020."
          },
          {
            type: "p",
            text: "If your property is Band E or above, you are compliant today. If it is Band F or G, you need to carry out eligible energy efficiency improvements or register an exemption before the tenancy runs."
          },
          {
            type: "p",
            text: "The cheapest improvements are usually loft insulation, cavity wall insulation, draught-proofing and heating controls. The EPC’s recommendation report shows typical costs and estimated savings."
          }
        ]
      },
      {
        id: "upcoming-standards",
        title: "Upcoming consultations and direction on higher standards",
        blocks: [
          {
            type: "p",
            text: "The government has set out its direction of travel towards higher minimum standards for the private rented sector, including proposals for rentals to reach **EPC Band C by 2030**. Those plans have been subject to consultation and the detail — including cost caps and exemptions — is not yet final."
          },
          {
            type: "p",
            text: "Treat proposals as a signal to plan ahead, not as law you can rely on today. Check GOV.UK for the current position before spending money, and keep any existing EPC so you can compare ratings as you improve the property."
          },
          {
            type: "p",
            text: "If higher standards are confirmed, the cost cap and exemptions are likely to be updated too. Reviewing your property now makes that transition easier."
          }
        ]
      },
      {
        id: "exemptions",
        title: "How to register a valid PRS exemption",
        blocks: [
          {
            type: "p",
            text: "There are three main exemption routes. Each must be supported by evidence, and each lasts for **5 years** before it needs reviewing:"
          },
          {
            type: "ul",
            items: [
              "**Cost cap:** if the cheapest recommended improvements to reach Band E would cost more than **£3,500** (including VAT), you can register a cost-cap exemption. Keep quotes and the EPC recommendation report as evidence.",
              "**Wall insulation:** if the property is suitable for cavity or solid wall insulation only in a case where the measure would be inappropriate, you can claim a wall insulation exemption. This usually needs written advice from a qualified installer or assessor.",
              "**Third-party consent:** where consent is needed from a third party — for example a tenant refusing wall insulation, or a mortgage lender or freeholder refusing permission — record that refusal."
            ]
          },
          {
            type: "p",
            text: "Register the exemption on the government’s **PRS Exemptions Register** before relying on it. Some listed buildings are exempt without registration where compliance would unacceptably alter the property’s character or appearance, but keep evidence of why the exemption applies; if you are unsure, take advice."
          },
          {
            type: "p",
            text: "A registered exemption is tied to the property and the landlord who registered it. If you sell the property or the exemption expires, check whether it still applies."
          }
        ]
      },
      {
        id: "mees-exemption-registration",
        title: "How do I complete a MEES exemption registration on the EPC Exemption Register?",
        blocks: [
          {
            type: "p",
            text: "Register free on the official GOV.UK PRS Exemptions Register. Choose the exemption that applies, enter the property details, give the reason and upload your evidence, such as improvement quotes, installer advice or a third-party refusal. The exemption lasts five years, then you must review or renew it."
          },
          {
            type: "p",
            text: "Keep copies of the register entry and supporting evidence with the property file, because local authorities can ask for them during enforcement."
          }
        ]
      },
      {
        id: "landlord-database",
        title: "What the landlord database requires for EPCs",
        blocks: [
          {
            type: "p",
            text: "The GOV.UK **Register your rental property** service asks for EPC evidence when you register each occupied property, so have the current certificate and its rating to hand. Add the EPC details when you register, and update the landlord database within 28 days if the certificate is renewed or the rating changes."
          },
          {
            type: "p",
            text: "Registration is rolling out across England. The [East of England](/landlord-database/east-of-england/) window opens on 15 January 2027 with a deadline of 14 April 2027, and the [East Midlands](/landlord-database/east-midlands/) opens on 15 February 2027 with a deadline of 14 May 2027. See all nine regions and their dates on the [landlord database hub](/landlord-database/)."
          },
          {
            type: "p",
            text: "It costs £65 per property per year. Safety certificates sit alongside the EPC in the same registration: read our guides to the [gas safety certificate](/guides/gas-safety-certificate-landlord-database/) and [EICR](/guides/eicr-electrical-safety-rules-landlords-england/), and check your [Making Tax Digital obligations](/mtd-check.html)."
          }
        ]
      },
      {
        id: "penalties",
        title: "Penalties for a missing EPC or invalid exemption",
        blocks: [
          {
            type: "p",
            text: "Local authorities enforce the EPC and MEES rules. Failing to have a valid EPC or letting a property below Band E without a registered exemption can lead to a penalty of up to **£5,000** per breach. There are separate penalties for failing to provide an EPC when required."
          },
          {
            type: "p",
            text: "Exemptions that are not properly registered or evidenced are easy to challenge during enforcement. Keep the EPC, quotes, consent refusals and the register entry together in your property file."
          }
        ]
      },
      {
        id: "checklist",
        title: "Your EPC action checklist",
        blocks: [
          {
            type: "checklist",
            items: [
              "Find the current EPC and check its rating and expiry date.",
              "If the rating is F or G, get quotes for improvements to reach Band E.",
              "If the cost cap or another exemption applies, register it on the PRS Exemptions Register.",
              "Keep the EPC, quotes and any consent refusals with the property file.",
              "Give a valid EPC to tenants before the tenancy starts.",
              "Add EPC evidence and details to the landlord database when you register.",
              "Update the landlord database within 28 days of a renewal or rating change.",
              "Before raising the rent, check the earliest valid date with the [Form 4A calculator](/form-4a-calculator/)."
            ]
          },
          {
            type: "p",
            text: "For the wider tenancy rules that changed on 1 May 2026, read our [Renters' Rights Act 2026 landlord guide](/guides/renters-rights-act-2026-landlord-guide/)."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "Does my rental property need to be EPC Band C now?",
        a: "No. The current minimum for domestic private rentals in England and Wales is Band E unless a valid exemption is registered. Proposals for a higher Band C standard by 2030 have been consulted on, but check GOV.UK for the confirmed rules before acting."
      },
      {
        q: "How long does an EPC last?",
        a: "A domestic EPC is valid for 10 years. If it has expired, you need a new assessment by an accredited energy assessor before re-letting to a new tenant or marketing the property; an existing tenancy can continue until then."
      },
      {
        q: "What if I own a listed building?",
        a: "Listed buildings can be exempt from the minimum rating requirement where carrying out the improvements would unacceptably alter the building’s character or appearance. The rules are technical, so keep written evidence and take advice if you are unsure."
      }
    ]
  },
  {
    slug: "deposit-protection-prescribed-information-checklist",
    menuLabel: "Deposit protection",
    title:
      "Tenancy Deposit Protection Rules: 30-Day Deadline & Prescribed Information Checklist",
    seoTitle:
      "Tenancy Deposit Protection Rules: 30-Day Deadline & Prescribed Information Checklist | SimplifyLet",
    description:
      "Protect tenancy deposits in a government-approved scheme within 30 calendar days, serve Prescribed Information on time, prove service and avoid 1x to 3x deposit penalties.",
    category: "Tenancy deposits",
    readingTime: "8 min read",
    summary:
      "Protect deposits within 30 calendar days in an approved scheme, serve Prescribed Information on time, prove service, and record protection details on the landlord database.",
    intro:
      "When you take a tenancy deposit for an assured shorthold or assured tenancy in England, it must be protected in a government-approved scheme within 30 calendar days — and the tenant must receive the Prescribed Information within the same 30-day window. These deadlines are strict, and getting them wrong can cost you far more than the deposit itself. This guide sets out the rules, the paperwork checklist and how deposit details fit into the landlord database.",
    atAGlance: [
      {
        label: "Protect the deposit",
        value:
          "Within 30 calendar days of receiving it, in DPS, MyDeposits, TDS or another approved scheme."
      },
      {
        label: "Serve Prescribed Information",
        value:
          "Within 30 calendar days of receiving the deposit, to the tenant and any guarantor."
      },
      {
        label: "Penalties",
        value:
          "A court can order the deposit returned plus compensation of 1x to 3x the deposit (between £1,000 and £5,000 in some cases)."
      },
      {
        label: "Landlord database",
        value:
          "Record deposit protection details when you register and update within 28 days of any change."
      }
    ],
    sections: [
      {
        id: "approved-schemes",
        title: "Choosing a government-approved deposit scheme",
        blocks: [
          {
            type: "p",
            text: "Deposits for assured tenancies in England must be protected in one of the government-approved tenancy deposit schemes: the **Deposit Protection Service (DPS)**, **MyDeposits** or the **Tenancy Deposit Scheme (TDS)**."
          },
          {
            type: "p",
            text: "Each scheme offers a **custodial** option (the scheme holds the money) or an **insured** option (you hold the money and pay insurance to the scheme). Both satisfy the law; pick the one that fits how you manage your properties and keep the scheme’s confirmation safe."
          },
          {
            type: "p",
            text: "If a deposit is paid by a guarantor or someone else on the tenant’s behalf, it is still a tenancy deposit and the same rules apply."
          }
        ]
      },
      {
        id: "protect-within-30-days",
        title: "The 30-calendar-day protection deadline",
        blocks: [
          {
            type: "p",
            text: "You must protect the deposit **within 30 calendar days of receiving it**. Calendar days include weekends and bank holidays, so count every day from the date the money reaches you."
          },
          {
            type: "p",
            text: "If you use a letting agent, check who actually receives the deposit and when. The landlord remains responsible for making sure the deadline is met, so ask for the scheme receipt and note the date."
          },
          {
            type: "p",
            text: "Once protected, the scheme will give you a certificate or confirmation showing the amount, the property address and the date of protection. Save it to your property file."
          }
        ]
      },
      {
        id: "prescribed-information",
        title: "Serving the Prescribed Information within 30 days",
        blocks: [
          {
            type: "p",
            text: "Within the same **30-day window** you must serve the **Prescribed Information** on the tenant and on any person who paid the deposit (for example, a guarantor). The Prescribed Information must include:"
          },
          {
            type: "ul",
            items: [
              "The landlord’s and tenant’s names and contact details.",
              "The property address and the amount of the deposit.",
              "The name, address and contact details of the deposit scheme, and how the deposit is held.",
              "The scheme’s terms and conditions, and its dispute resolution procedure.",
              "A statement confirming that the Prescribed Information is accurate to the best of your knowledge.",
              "The scheme’s official Prescribed Information leaflet and the signed acknowledgement where required."
            ]
          },
          {
            type: "p",
            text: "Most schemes provide a template for the Prescribed Information — use it, fill in every field, and send it with the scheme leaflet. Keep a copy of what you sent."
          },
          {
            type: "p",
            text: "If the tenancy is renewed or replaced, re-serve the Prescribed Information and check whether the scheme requires the deposit to be re-protected. Re-serving within 30 days of the renewal avoids arguments later."
          }
        ]
      },
      {
        id: "proof-of-service",
        title: "Proof-of-service best practices",
        blocks: [
          {
            type: "p",
            text: "If a dispute reaches court, you will need to show **when** and **how** you served the Prescribed Information. Good practice includes:"
          },
          {
            type: "ul",
            items: [
              "Email the Prescribed Information and ask the tenant to reply confirming receipt.",
              "Send a signed paper copy by first-class post or hand-deliver it, and note the date.",
              "Keep read receipts, delivery records and a dated copy of exactly what was sent.",
              "Store the scheme certificate, Prescribed Information and proof of service together for the whole tenancy and afterwards while a dispute is possible."
            ]
          },
          {
            type: "p",
            text: "A short covering note listing the enclosed documents and the date sent is simple and very persuasive evidence."
          }
        ]
      },
      {
        id: "penalties",
        title: "Financial penalties: 1x to 3x the deposit",
        blocks: [
          {
            type: "p",
            text: "If you fail to protect the deposit or fail to serve the Prescribed Information correctly, the tenant can apply to the county court. The court can order you to repay the deposit, or pay it into a scheme, and to pay the tenant compensation of **between 1x and 3x the amount of the deposit**."
          },
          {
            type: "p",
            text: "The court has discretion over the amount within that range. In addition, a failure to comply affects possession proceedings — before section 21 was abolished on 1 May 2026 a landlord could not serve a valid section 21 notice while in breach, and under the Renters’ Rights Act a history of non-compliance can still undermine a possession claim."
          },
          {
            type: "p",
            text: "Failing to register on the landlord database or update within 28 days carries its own penalties of up to £7,000."
          }
        ]
      },
      {
        id: "landlord-database",
        title: "Recording deposit protection details on the landlord database",
        blocks: [
          {
            type: "p",
            text: "The GOV.UK **Register your rental property** service asks for details of the tenancy, including the deposit. Keep the scheme name, protection date and amount ready when you register the property, and update the landlord database within 28 days if the deposit details change — for example, on renewal or when the tenancy ends."
          },
          {
            type: "p",
            text: "Check when your region opens on the [landlord database hub](/landlord-database/). The [East of England](/landlord-database/east-of-england/) opens on 15 January 2027 (deadline 14 April 2027) and the [East Midlands](/landlord-database/east-midlands/) opens on 15 February 2027 (deadline 14 May 2027)."
          },
          {
            type: "p",
            text: "It costs £65 per property per year and updates are free. Pair this guide with our [gas safety certificate guide](/guides/gas-safety-certificate-landlord-database/), [EICR guide](/guides/eicr-electrical-safety-rules-landlords-england/) and [EPC guide](/guides/epc-rules-exemptions-landlord-database/) to get your file ready, and use the [Form 4A calculator](/form-4a-calculator/) and [MTD check](/mtd-check.html) for your other landlord admin."
          }
        ]
      },
      {
        id: "checklist",
        title: "Your deposit protection action checklist",
        blocks: [
          {
            type: "checklist",
            items: [
              "Count 30 calendar days from the date you receive the deposit.",
              "Protect the deposit in an approved scheme within those 30 days.",
              "Save the scheme certificate or confirmation.",
              "Serve the Prescribed Information and scheme leaflet on the tenant and any guarantor within 30 days.",
              "Keep dated proof of how and when you served the documents.",
              "Re-serve the Prescribed Information if the tenancy is renewed.",
              "Record the deposit protection details on the landlord database and update them within 28 days of any change.",
              "Check the earliest valid start date for any rent increase using the [Form 4A calculator](/form-4a-calculator/)."
            ]
          },
          {
            type: "p",
            text: "For the wider tenancy rules that changed on 1 May 2026, read our [Renters' Rights Act 2026 landlord guide](/guides/renters-rights-act-2026-landlord-guide/)."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "Do the 30 days include weekends and bank holidays?",
        a: "Yes. The deadline is 30 calendar days, so weekends and bank holidays count. Start counting from the day after you receive the deposit and aim to protect it and serve the Prescribed Information as early as possible."
      },
      {
        q: "Who must receive the Prescribed Information?",
        a: "The tenant and anyone else who paid the deposit, such as a guarantor. If there are joint tenants, serve it on each of them and keep proof of service for every person."
      },
      {
        q: "Do I need to re-serve Prescribed Information when a tenancy renews?",
        a: "Yes. It is safest to re-serve the Prescribed Information within 30 days of any renewal or replacement tenancy, and to check whether the scheme requires the deposit to be re-protected. Keep the new proof of service with your records."
      }
    ]
  },
  {
    slug: "april-2027-landlord-tax-changes",
    menuLabel: "April 2027 tax changes",
    title: "How the April 2027 Property Tax Changes Affect Landlords",
    seoTitle:
      "April 2027 Government Landlord Tax Hikes Explained (24% & 44%) | SimplifyLet",
    description:
      "From 6 April 2027, rental profit tax rates rise to 24%, 44% and 49% in England, Wales and Northern Ireland. See how the new rules, Section 24 relief and £30,000 MTD threshold affect self-managing landlords.",
    category: "Tax & Accounting",
    readingTime: "8 min read",
    summary:
      "From 6 April 2027, rental profit is taxed at 24%, 44% and 49%. See how the new rates, the Section 24 mortgage interest credit and the £30,000 Making Tax Digital threshold affect your take-home profit.",
    intro:
      "From 6 April 2027, income from letting residential property in England, Wales, and Northern Ireland gets its own set of Income Tax rates — 4 percentage points higher than standard salary or pension rates. This plain-English guide for self-managing landlords explains the government landlord tax hikes and changes in tax for landlords under the Budget: what the new 24%, 44%, and 49% rates mean for your take-home profit, how mortgage interest relief adjusts, and why April 2027 also brings a £30,000 Making Tax Digital deadline. An independent guide, not part of GOV.UK.",
    glanceTitle: "At a glance: what changes in April 2027",
    atAGlance: [
      {
        label: "New property tax rates",
        value:
          "From 6 April 2027: 24% basic, 44% higher and 49% additional on rental profit."
      },
      {
        label: "Section 24 finance cost credit",
        value:
          "Rises from 20% to 24% on mortgage interest, still capped at the basic property rate."
      },
      {
        label: "Making Tax Digital",
        value:
          "Quarterly updates required from 6 April 2027 if gross qualifying income exceeded £30,000 in 2025/26."
      },
      {
        label: "Who it applies to",
        value:
          "Individual landlords in England, Wales and Northern Ireland — not Scotland or limited companies."
      }
    ],
    sections: [
      {
        id: "budget-tax-hikes",
        title: "How the Budget landlord tax hikes change rental profit from April 2027",
        blocks: [
          {
            type: "p",
            text: "From 6 April 2027, Budget landlord tax hikes raise rental profit rates to 24% basic, 44% higher and 49% additional. Self-managing landlords should check allowable expenses, the Section 24 credit and Making Tax Digital. Use our [UK landlord tax calculator](/landlord-tax-estimator.html) to compare 2026/27 and 2027/28 tax bills."
          }
        ]
      },
      {
        id: "new-property-tax-rates",
        title: "What are the new property tax rates from April 2027?",
        blocks: [
          {
            type: "p",
            text: "Previously, rental profits were added on top of your wages or pension and taxed at standard Income Tax rates (20%, 40%, and 45%). Following the 2025 and October 2026 Budgets, the government created separate rates specifically for property income starting in the 2027 to 2028 tax year (from 6 April 2027)."
          },
          {
            type: "table",
            caption: "Property income tax rates compared for 2026/27 and from 6 April 2027",
            headers: [
              "Tax band (2027/28 thresholds)",
              "Salary, pension & trading income",
              "Rental profit (2026/27)",
              "Rental profit (from 6 April 2027)"
            ],
            rows: [
              ["Personal Allowance (up to £12,570)", "0%", "0%", "0%"],
              ["Basic rate (£12,571 to £50,270)", "20%", "20%", "**24%**"],
              ["Higher rate (£50,271 to £125,140)", "40%", "40%", "**44%**"],
              ["Additional rate (over £125,140)", "45%", "45%", "**49%**"]
            ]
          },
          {
            type: "p",
            text: "**Note:** These rates apply to individual landlords resident in England, Wales, and Northern Ireland. Scotland sets separate devolved rates, and the Senedd has powers to set separate Welsh property rates in future. Landlords who hold properties inside a Limited Company pay Corporation Tax instead and are unaffected by these personal Income Tax changes."
          }
        ]
      },
      {
        id: "hidden-rules",
        title: "Three rules that catch self-managing landlords out",
        blocks: [
          {
            type: "h3",
            text: "1. Your Personal Allowance is used against wages first"
          },
          {
            type: "p",
            text: "Under the April 2027 ordering rules, HMRC applies your £12,570 tax-free Personal Allowance and your £37,700 basic-rate band to your employment, self-employment, or pension income first. Your rental profit sits on top as the final slice."
          },
          {
            type: "p",
            text: "If your salary already uses up your basic-rate band (over £50,270), every pound of taxable rental profit is taxed at 44%."
          },
          {
            type: "h3",
            text: "2. Mortgage interest relief (Section 24) stays capped at the basic rate"
          },
          {
            type: "p",
            text: "If you have a buy-to-let mortgage in your own name, you still cannot deduct mortgage interest as an expense before calculating your taxable profit. Instead, you receive a tax credit at the basic property rate."
          },
          {
            type: "ul",
            items: [
              "**From 6 April 2027**, that finance cost tax credit rises from 20% to 24% to match the new basic property rate.",
              "**Why higher-rate landlords feel the squeeze:** if you pay 44% tax on your rental profit, you pay 44p in tax for every £1 of gross profit, while only getting 24p back on every £1 of mortgage interest — a 20p gap on your finance costs."
            ]
          },
          {
            type: "h3",
            text: "3. The £30,000 Making Tax Digital (MTD) threshold hits on the same day"
          },
          {
            type: "p",
            text: "6 April 2027 is also the date Making Tax Digital for Income Tax becomes mandatory for landlords and sole traders whose combined gross income (rent before expenses, plus any self-employment turnover) exceeded £30,000 in the 2025/26 tax year."
          },
          {
            type: "ul",
            items: [
              "**It is based on total rent collected, not profit.** If you collect £2,600 a month in rent (£31,200 a year), you are in scope even if mortgage payments and repairs leave you with a small profit.",
              "You will need HMRC-recognised software to keep digital records and send quarterly updates.",
              "Check if and when you need to join MTD with our [free Making Tax Digital check](/mtd-check.html)."
            ]
          }
        ]
      },
      {
        id: "worked-example",
        title: "Worked example: Higher-rate landlord with a mortgage",
        blocks: [
          {
            type: "p",
            text: "To see how the 4-percentage-point rise works in practice, look at a typical self-managing landlord in England:"
          },
          {
            type: "ul",
            items: [
              "**Salary:** £55,000 (already uses the full £12,570 Personal Allowance and £37,700 basic-rate band)",
              "**Annual rent collected:** £18,000 (£1,500/month)",
              "**Allowable running expenses** (repairs, insurance, gas safety, database fee): £3,000",
              "**Annual mortgage interest:** £6,000"
            ]
          },
          {
            type: "table",
            caption:
              "Worked example comparing the property tax bill in 2026/27 and from 6 April 2027",
            headers: ["Step", "2026/27 Tax Year", "From 6 April 2027"],
            rows: [
              [
                "1. Taxable rental profit (£18,000 rent minus £3,000 expenses)",
                "£15,000",
                "£15,000"
              ],
              [
                "2. Tax on rental profit (at higher property rate)",
                "£6,000 (40%)",
                "£6,600 (44%)"
              ],
              [
                "3. Minus mortgage interest tax credit (£6,000 at basic property rate)",
                "−£1,200 (20%)",
                "−£1,440 (24%)"
              ],
              ["**Total property tax bill**", "**£4,800**", "**£5,160**"],
              [
                "Real cash profit left (£15,000 minus £6,000 interest minus tax)",
                "£4,200",
                "£3,840"
              ]
            ]
          },
          {
            type: "p",
            text: "In this example, the landlord pays **£360 more tax per year** — a 4% direct rise on the £9,000 real profit after mortgage interest. If the property is owned mortgage-free, the tax on £15,000 profit rises by £600 (from £6,000 to £6,600)."
          },
          {
            type: "p",
            text: "Try your own figures with the [UK landlord tax calculator](/landlord-tax-estimator.html) to see your 2026/27 and 2027/28 tax bills, Section 24 credit and Making Tax Digital status side by side."
          }
        ]
      },
      {
        id: "prepare",
        title: "Practical steps to prepare before April 2027",
        blocks: [
          {
            type: "checklist",
            items: [
              "**Check every allowable expense you claim:** At a 44% marginal tax rate, missing £500 of legitimate deductible expenses (such as CP12 gas checks, EICRs, landlord insurance, replacement of domestic items, or the £65 annual property registration fee) costs you £220 in unnecessary tax.",
              "**Review your rent against market rates:** Under the Renters’ Rights Act, rent increases can only be made once a year using a Section 13 notice (Form 4A) with at least two months’ notice. Work out your earliest valid rent increase date with our [Form 4A calculator](/form-4a-calculator/).",
              "**Check whether MTD applies to your 2025/26 rent:** Add up your gross rental income (your share only, if jointly owned) from 6 April 2025 to 5 April 2026. If it is over £30,000, choose MTD-compatible software before April 2027.",
              "**Speak to a property accountant before restructuring:** Moving existing properties into a Limited Company triggers Capital Gains Tax and Stamp Duty Land Tax (SDLT) on the transfer, plus early repayment charges on mortgages. Always get personalised numbers from a qualified UK tax adviser before changing ownership structure."
            ]
          }
        ]
      },
      {
        id: "sources",
        title: "Official GOV.UK sources & further reading",
        blocks: [
          {
            type: "ul",
            items: [
              "[GOV.UK: Income Tax — changes to tax rates for property and savings income](https://www.gov.uk/income-tax-rates) (published 29 October 2026)",
              "[GOV.UK: Find out if and when you need to use Making Tax Digital for Income Tax](https://www.gov.uk/guidance/check-when-to-sign-up-for-making-tax-digital-for-income-tax)",
              "[GOV.UK: Work out your rental income when you let property](https://www.gov.uk/renting-out-a-property)"
            ]
          },
          {
            type: "p",
            text: "General information for landlords in England, not legal or tax advice. Tax rates and legislation are subject to parliamentary approval and may change, so check GOV.UK for the latest position before making decisions."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "When do the new 24%, 44% and 49% property tax rates start?",
        a: "The new property rates apply from 6 April 2027, the start of the 2027/28 tax year. For 2026/27, rental profit continues to be taxed at the standard 20%, 40% and 45% rates, with a 20% Section 24 finance cost credit."
      },
      {
        q: "Do the new property tax rates apply in Scotland or to limited companies?",
        a: "No. These rates apply to individual landlords in England, Wales and Northern Ireland. Scotland sets its own devolved income tax rates, and properties held inside a limited company are subject to Corporation Tax instead of these personal Income Tax rates."
      },
      {
        q: "Can I still deduct mortgage interest from my rental profit?",
        a: "No. Under Section 24 you cannot deduct mortgage interest as an expense when working out taxable rental profit. Instead you receive a finance cost tax credit at the basic property rate, rising from 20% to 24% on 6 April 2027, capped at the lower of your mortgage interest, rental profit or adjusted total income above the Personal Allowance."
      },
      {
        q: "How are rental profits taxed on top of my salary or pension?",
        a: "HMRC applies your Personal Allowance and basic-rate band to your salary, pension or self-employment income first. Taxable rental profit then sits on top as the final slice. If your other income already exceeds £50,270, your rental profit falls into the 44% higher property rate from 6 April 2027; above £125,140 it is taxed at 49%."
      },
      {
        q: "Do the new property tax rates affect jointly owned rental properties?",
        a: "Yes, but each owner is taxed on their own share of the rental profit at their own marginal rate. Enter only your share of rent and expenses in the tax estimator, and take advice if the ownership shares are unequal or held through a trust."
      }
    ],
    toolTeaser: {
      eyebrow: "Free UK landlord tax calculator",
      title: "Estimate your 2027 tax bill",
      text: "Put in your salary, rent, expenses and mortgage interest to compare 2026/27 and 2027/28 side by side, including the Section 24 credit and your Making Tax Digital status.",
      href: "/landlord-tax-estimator.html",
      button: "Open the tax calculator"
    }
  },
  {
    slug: "costs-of-being-a-landlord-england",
    menuLabel: "Costs of being a landlord",
    title: "Costs of Being a Landlord in England (2026/27): Is It Still Worth It?",
    seoTitle:
      "Costs of Being a Landlord in England (2026/27): Is It Still Worth It? | SimplifyLet",
    description:
      "A plain-English breakdown of the real annual costs of being a landlord in England in 2026 and 2027—from safety certificates and the £65 database fee to the April 2027 24% & 44% tax rates.",
    category: "Property Management & Tax",
    readingTime: "9 min read",
    summary:
      "Every mandatory compliance cost, maintenance and void allowance, and how the April 2027 property tax rates affect real take-home cash profit for self-managing landlords in England.",
    intro:
      "Whether you are thinking about letting out a property for the first time or deciding whether to keep an existing buy-to-let, working out the real costs of being a landlord in England matters more in 2026 and 2027 than ever before. A plain-English breakdown for self-managing landlords in England: every mandatory annual compliance cost, typical maintenance and void allowances, and how the April 2027 property tax rates affect take-home cash profit. An independent guide, not part of GOV.UK.",
    glanceTitle: "At a glance: the real costs of being a landlord in England",
    atAGlance: [
      {
        label: "Mandatory compliance costs",
        value:
          "Expect roughly £350 to £650 per year on average for Gas Safety (CP12), 5-year EICR amortisation, EPC, deposit protection, and the new £65 annual Landlord Database fee."
      },
      {
        label: "Self-managing vs. letting agent",
        value:
          "Managing a property yourself saves £1,200 to £2,500+ per year in high-street management fees (typically 8%–15% + VAT), which is often the difference between breaking even and losing money."
      },
      {
        label: "The April 2027 tax squeeze",
        value:
          "From 6 April 2027, rental profit tax rates rise to 24% (basic rate) and 44% (higher rate)—making it essential to calculate your post-tax cashflow before committing."
      }
    ],
    sections: [
      {
        id: "is-being-a-landlord-worth-it",
        title: "Is being a landlord worth it in England in 2026 and 2027?",
        blocks: [
          {
            type: "p",
            text: "Being a landlord in England is still worth it primarily for investors who self-manage, own properties with low or moderate borrowing, and buy for long-term capital growth rather than immediate high monthly cashflow. With higher interest rates, stricter Renters' Rights Act compliance rules, and 24%–44% property tax rates from April 2027, heavily mortgaged properties managed by full-service letting agents often generate slim net cash profit after tax."
          },
          {
            type: "p",
            text: "To see whether the numbers work for your property, break your expenses into three buckets: fixed legal compliance, running and maintenance costs, and Income Tax."
          }
        ]
      },
      {
        id: "mandatory-compliance-costs",
        title: "1. Mandatory compliance & registration costs in England",
        blocks: [
          {
            type: "p",
            text: "Even if nothing breaks all year, every private landlord in England must budget for statutory safety checks and registration fees."
          },
          {
            type: "table",
            caption: "Typical mandatory compliance costs for landlords in England",
            headers: [
              "Cost item",
              "Typical cost (England)",
              "How often?",
              "Annualised cost"
            ],
            rows: [
              [
                "Landlord Database registration (“Register your rental property”)",
                "£65 (no VAT)",
                "Annual",
                "£65 / yr"
              ],
              [
                "Gas Safety Certificate (CP12) (if property has gas)",
                "£65 – £110",
                "Annual",
                "~£85 / yr"
              ],
              [
                "Electrical Safety Report (EICR)",
                "£150 – £280",
                "Every 5 years",
                "~£45 / yr"
              ],
              [
                "Energy Performance Certificate (EPC)",
                "£65 – £110",
                "Every 10 years (when re-letting)",
                "~£10 / yr"
              ],
              [
                "Tenancy Deposit Protection",
                "Free (custodial) or £15–£30 (insured)",
                "Per tenancy",
                "£0 – £30"
              ],
              [
                "Local Council Selective / Additional Licensing (postcode dependent)",
                "£500 – £1,000+",
                "Every 5 years (where applicable)",
                "£0 – £200 / yr"
              ]
            ]
          },
          {
            type: "p",
            text: "**Note:** Under the Tenant Fees Act 2019, landlords cannot pass referencing, inventory, or tenancy setup fees onto tenants—those costs sit with you."
          }
        ]
      },
      {
        id: "running-maintenance-void-costs",
        title: "2. Day-to-day running, maintenance & void costs",
        blocks: [
          {
            type: "p",
            text: "Alongside legal certificates, realistic landlords set aside money every month for wear and tear, insurance, and empty periods between tenancies:"
          },
          {
            type: "ul",
            items: [
              "**Landlord buildings & liability insurance:** Typically £180 to £350 per year (standard residential home insurance does not cover rental properties).",
              "**Repairs & maintenance reserve:** A sensible rule of thumb is 10% of annual rent (or roughly £1,000–£1,500/year) to cover boiler servicing, plumbing callouts, appliance replacements, and redecorating between tenancies.",
              "**Void periods (empty weeks):** Allowing 2 to 3 weeks of empty property per year (roughly 4%–6% of annual rent) covers tenant changeovers and council tax/standing utility bills while the property is vacant.",
              "**Letting agent fees (if you don't self-manage):** Full management typically costs 10% to 15% + VAT of monthly rent, plus £300–£600 tenant-find/renewal fees. Self-managing keeps that £1,500–£2,500+ in your pocket."
            ]
          }
        ]
      },
      {
        id: "worked-example",
        title: "3. Worked example: Real cash profit on a typical £1,350/month rental",
        blocks: [
          {
            type: "p",
            text: "Look at how the numbers add up for a self-managing landlord in England collecting £16,200/year (£1,350/month) in rent:"
          },
          {
            type: "table",
            caption: "Worked example: annual cash profit for a £1,350/month rental in 2027/28",
            headers: [
              "Line item",
              "Mortgage-free property",
              "Property with £6,500/yr mortgage interest"
            ],
            rows: [
              ["Gross annual rent collected", "£16,200", "£16,200"],
              [
                "Minus mandatory certificates & £65 database fee",
                "-£220",
                "-£220"
              ],
              ["Minus landlord insurance", "-£250", "-£250"],
              [
                "Minus repairs, maintenance & void allowance",
                "-£1,730",
                "-£1,730"
              ],
              ["Taxable rental profit", "£14,000", "£14,000"],
              ["Minus mortgage interest paid", "£0", "-£6,500"],
              ["Pre-tax cash surplus", "£14,000", "£7,500"],
              [
                "Estimated Income Tax (2027/28 — 24% basic rate)",
                "-£3,360",
                "-£1,800 (after 24% Section 24 credit)"
              ],
              [
                "Estimated Income Tax (2027/28 — 44% higher rate)",
                "-£6,160",
                "-£4,600 (44% tax minus 24% Section 24 credit)"
              ],
              [
                "**Net take-home cash profit (Basic / Higher rate)**",
                "**£10,640 / £7,840**",
                "**£5,700 / £2,900**"
              ]
            ]
          },
          {
            type: "p",
            text: "As the table shows, your tax bracket and mortgage interest make the biggest difference to whether being a landlord is worth it—especially once the April 2027 property tax rates take effect."
          },
          {
            type: "p",
            text: "Run your own numbers with our free [UK Landlord Tax Calculator](/landlord-tax-estimator.html)."
          }
        ]
      },
      {
        id: "protect-your-profit",
        title: "Four ways self-managing landlords protect their profit",
        blocks: [
          {
            type: "ul",
            items: [
              "**Self-manage with a repeatable checklist instead of paying 12% + VAT:** With modern online referencing (£20–£30 per tenant), free custodial deposit schemes, and a simple renewal calendar, managing 1–3 properties yourself takes only a few hours a month.",
              "**Claim every allowable running expense:** Keep receipts for repairs, safety certificates, landlord insurance, mileage to property inspections, software, and your £65 annual registration fee—every £100 of allowable expenses saves £24 (basic rate) or £44 (higher rate) in tax from April 2027.",
              "**Review rents annually using Form 4A:** Under the Renters' Rights Act, you can adjust rent to market rates once every 12 months by serving a Section 13 notice (Form 4A) with at least 2 months' notice. Check your earliest valid rent increase date with our [Form 4A Calculator](/form-4a-calculator/).",
              "**Stay ahead of compliance deadlines to avoid fines:** A single missed deposit deadline or unserved certificate can cost far more than a full year's rental profit."
            ]
          }
        ]
      },
      {
        id: "sources",
        title: "Official GOV.UK sources & useful tools",
        blocks: [
          {
            type: "ul",
            items: [
              "[GOV.UK: Renting out your property — landlord responsibilities](https://www.gov.uk/renting-out-a-property/landlord-responsibilities)",
              "[GOV.UK: Work out your rental income when you let property](https://www.gov.uk/renting-out-a-property/working-out-your-rental-income)",
              "[SimplifyLet free registration checklist](/index.html#signup) and [Renters' Rights Act guide](/guides/renters-rights-act-2026-landlord-guide/)",
              "[SimplifyLet UK Landlord Tax Calculator (2026/27 & 2027/28)](/landlord-tax-estimator.html)"
            ]
          },
          {
            type: "p",
            text: "General information for landlords in England, not legal or tax advice. Rules, tax rates, and costs vary by property and personal circumstances, so check GOV.UK or speak to a qualified accountant before making investment decisions."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "How much does it cost to become a landlord in England for the first time?",
        a: "Before your first tenant moves in, expect to spend roughly £400 to £750 on initial compliance setup: Gas Safety certificate (~£85), 5-year EICR (~£200), EPC (~£80), smoke/carbon monoxide alarms (~£60), landlord insurance (~£250), and the £65 Landlord Database registration fee—plus any repairs needed to meet safety standards."
      },
      {
        q: "Is it worth being a landlord if I am a higher-rate taxpayer?",
        a: "From 6 April 2027, higher-rate taxpayers in England pay 44% tax on rental profits while receiving only a 24% tax credit on mortgage interest. If you have a large mortgage and pay 44% tax, net monthly cashflow can be tight unless you own the property with low borrowing, split ownership with a basic-rate spouse, or invest for long-term house price growth."
      },
      {
        q: "How much do letting agents charge compared to self-managing?",
        a: "Full-management letting agents in England typically charge 8% to 15% + VAT (9.6% to 18% inclusive) of monthly rent, plus extra fees for tenancy setup, renewals, and inventories. On a £1,350/month property, self-managing typically saves £1,800 to £2,800 every year."
      }
    ]
  },
  {
    slug: "landlord-certificates-checklist-england",
    menuLabel: "Landlord certificates checklist",
    title:
      "Landlord Certificates Checklist: Every Certificate You Need in England (2026)",
    seoTitle:
      "Landlord Certificates Checklist: Every Certificate You Need in England (2026) | SimplifyLet",
    description:
      "A plain-English landlord certificates checklist for England: Gas Safety (CP12), 5-year EICR, EPC, smoke & CO alarms, and which certificates you must upload to the new Landlord Database.",
    category: "Safety & Compliance",
    readingTime: "8 min read",
    summary:
      "Which landlord certificates are mandatory in England, how often each expires, when to give copies to tenants, and what to upload to the new Landlord Database.",
    intro:
      "If you let a residential property in England, you are legally required to hold specific landlord certificates and safety records before a tenant moves in—and keep them renewed throughout the tenancy. Under the Renters' Rights Act 2026, you must also upload valid certificate details when registering on the government's “Register your rental property” database. A plain-English summary for self-managing landlords in England: which certificates are mandatory, how often each one expires, and when you must give copies to your tenant. An independent guide, not part of GOV.UK.",
    glanceTitle: "At a glance: landlord certificates checklist for England",
    atAGlance: [
      {
        label: "The 3 core landlord certificates",
        value:
          "Gas Safety Certificate (CP12 — every 12 months), Electrical Installation Condition Report (EICR — every 5 years), and Energy Performance Certificate (EPC — every 10 years, minimum rating E)."
      },
      {
        label: "Additional mandatory safety & deposit records",
        value:
          "Working smoke and carbon monoxide alarm checks on day one, Legionella risk assessment, and Tenancy Deposit Protection Prescribed Information within 30 days."
      },
      {
        label: "Required for the Landlord Database",
        value:
          "You will need valid CP12, EICR, and EPC evidence ready before registering each property during your region's rollout window."
      }
    ],
    sections: [
      {
        id: "which-certificates-required",
        title: "Which landlord certificates are legally required in England?",
        blocks: [
          {
            type: "p",
            text: "Every private landlord in England must hold a valid Energy Performance Certificate (EPC) and a 5-year Electrical Installation Condition Report (EICR), plus an annual Gas Safety Certificate (CP12) if the property has any gas appliances. You must also test smoke and carbon monoxide alarms on the first day of every new tenancy and protect the tenant's deposit within 30 calendar days."
          },
          {
            type: "table",
            caption: "Landlord certificates and safety records in England compared",
            headers: [
              "Certificate / Record",
              "Is it mandatory?",
              "Renewal interval",
              "Deadline to give to tenant",
              "Required for Landlord Database?"
            ],
            rows: [
              [
                "Gas Safety Certificate (CP12)",
                "Yes (if property has gas)",
                "Every 12 months",
                "Before move-in; within 28 days of annual check",
                "Yes"
              ],
              [
                "Electrical Safety Report (EICR)",
                "Yes (all private tenancies)",
                "Every 5 years",
                "Before move-in; within 28 days of renewal",
                "Yes"
              ],
              [
                "Energy Performance Certificate (EPC)",
                "Yes (unless legally exempt)",
                "Every 10 years (before re-letting)",
                "At viewing / before tenancy agreement",
                "Yes"
              ],
              [
                "Smoke & Carbon Monoxide Alarm Check",
                "Yes (all private tenancies)",
                "Tested on Day 1 of each new tenancy",
                "Recorded at move-in handover",
                "Recommended"
              ],
              [
                "Deposit Protection & Prescribed Info",
                "Yes (if taking a deposit)",
                "Once per tenancy (within 30 days of receipt)",
                "Within 30 calendar days of receiving deposit",
                "Tenancy details"
              ],
              [
                "Legionella Risk Assessment",
                "Yes (duty of care)",
                "Reviewed every 2 years or at tenant change",
                "Keep written record for inspection",
                "Recommended"
              ]
            ]
          }
        ]
      },
      {
        id: "gas-safety-certificate",
        title: "1. Gas Safety Certificate (CP12) — Annual",
        blocks: [
          {
            type: "p",
            text: "If your property has a gas boiler, gas hob, or gas fire, a Gas Safe registered engineer must inspect all gas appliances and flues every 12 months and issue a Landlord Gas Safety Record (CP12)."
          },
          {
            type: "ul",
            items: [
              "**Keep your anniversary date:** You can arrange your annual check up to 2 months before the current CP12 expires and retain the original expiry date (giving you up to 14 months on the new certificate).",
              "**Tenant copy rule:** Give a copy to new tenants before they move in, and give renewal certificates to existing tenants within 28 days of the check.",
              "Read our full [Gas Safety Certificate (CP12) guide and free calendar reminder](/guides/gas-safety-certificate-landlord-database/) →"
            ]
          }
        ]
      },
      {
        id: "eicr",
        title: "2. Electrical Installation Condition Report (EICR) — Every 5 Years",
        blocks: [
          {
            type: "p",
            text: "All fixed electrical wiring, consumer units (fuse boxes), sockets, and light fittings must be inspected and tested by a qualified electrician at least once every 5 years."
          },
          {
            type: "ul",
            items: [
              "**Fixing faults:** If the EICR comes back Unsatisfactory with C1, C2, or FI codes, you must complete remedial work within 28 days (or sooner if specified) and send written confirmation of the repair to both your tenant and the local council.",
              "**PAT testing:** Portable appliance testing on landlord-supplied plug-in items (like fridges or washing machines) is not strictly mandated by the 5-year EICR law, though annual visual checks and periodic PAT tests are best practice.",
              "Read our full [Landlord 5-Year Electrical Test (EICR) guide](/guides/eicr-electrical-safety-rules-landlords-england/) →"
            ]
          }
        ]
      },
      {
        id: "epc",
        title: "3. Energy Performance Certificate (EPC) — Every 10 Years (Minimum Rating E)",
        blocks: [
          {
            type: "p",
            text: "Under Minimum Energy Efficiency Standards (MEES), your rental property must have a valid EPC rating of E or above before you market or let it to a new tenant."
          },
          {
            type: "ul",
            items: [
              "**When an EPC expires mid-tenancy:** If your 10-year EPC expires while an existing tenant stays on in a rolling periodic tenancy, you do not have to renew it immediately—unless you re-let to a new tenant or need valid evidence to upload to the Landlord Database.",
              "**Exemptions:** Properties rated F or G cannot be legally let unless you register a valid exemption on the official GOV.UK PRS Exemptions Register.",
              "Read our full [EPC Rules & MEES Exemption Register guide](/guides/epc-rules-exemptions-landlord-database/) →"
            ]
          }
        ]
      },
      {
        id: "alarms",
        title: "4. Smoke & Carbon Monoxide Alarms (Day-1 Move-In Check)",
        blocks: [
          {
            type: "p",
            text: "Under the Smoke and Carbon Monoxide Alarm (Amendment) Regulations 2022, you must ensure:"
          },
          {
            type: "ul",
            items: [
              "At least one working smoke alarm is installed on every storey used as living accommodation.",
              "A working carbon monoxide (CO) alarm is installed in any room used as living accommodation that contains a fixed combustion appliance (such as a gas boiler, gas fire, or wood burner—gas cookers are excluded).",
              "**Written proof matters:** Test every alarm on the first day of the tenancy and have your tenant sign a move-in checklist confirming they heard the alarms sound. During the tenancy, tenants are responsible for replacing batteries, while landlords must repair or replace faulty alarms as soon as reported."
            ]
          }
        ]
      },
      {
        id: "other-checks",
        title: "5. Additional Compliance Checks Before Move-In",
        blocks: [
          {
            type: "p",
            text: "Alongside safety certificates, make sure these four legal checks are completed before handing over the keys:"
          },
          {
            type: "ul",
            items: [
              "**Tenancy Deposit Protection (30-day rule):** Protect the deposit in an approved scheme (DPS, MyDeposits, or TDS) and serve the full Prescribed Information within 30 calendar days of receiving the money. See our [Deposit Protection Checklist](/guides/deposit-protection-prescribed-information-checklist/).",
              "**Right to Rent check:** Check original passport/ID documents or an online Home Office share code for all adult occupiers (aged 18+) before the tenancy starts.",
              "**Written tenancy terms & GOV.UK guidance:** Provide your written periodic tenancy statement and the latest How to Rent guide (plus the Renters' Rights Act Information Sheet 2026 for pre-May 2026 tenancies).",
              "**Local council licensing:** Check whether your property falls inside a council Selective Licensing or Additional HMO Licensing area—unlicensed properties face fines up to £30,000."
            ]
          }
        ]
      },
      {
        id: "sources",
        title: "Official GOV.UK sources & helpful tools",
        blocks: [
          {
            type: "ul",
            items: [
              "[GOV.UK: Renting out your property — safety responsibilities](https://www.gov.uk/renting-out-a-property)",
              "[GOV.UK: Electrical safety standards in the private rented sector](https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-rented-sector-guidance-for-landlords-tenants-and-local-authorities)",
              "[GOV.UK: Smoke and carbon monoxide alarms — explanatory booklet for landlords](https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords)",
              "[SimplifyLet Free Landlord Database Registration Checklist](/index.html#signup)",
              "[SimplifyLet Renters' Rights Act 2026 Landlord Guide](/guides/renters-rights-act-2026-landlord-guide/)"
            ]
          },
          {
            type: "p",
            text: "General information for landlords in England, not legal or tax advice. Rules and dates change, so check GOV.UK for the latest position."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "What certificates do I need to rent out a house in England?",
        a: "At minimum, you need a valid EPC (rating E or above), a 5-year EICR electrical safety report, and—if the property has gas—an annual Gas Safety Certificate (CP12). You must also record smoke and carbon monoxide alarm tests on day one and protect any tenancy deposit within 30 days."
      },
      {
        q: "Which landlord certificates have to be uploaded to the new Landlord Database?",
        a: "When registering on the government's “Register your rental property” service in England, you must provide details and valid evidence for your Gas Safety Certificate (CP12) (if applicable), EICR electrical report, and EPC, alongside any local HMO or selective licence details."
      },
      {
        q: "What happens if a landlord certificate expires during a tenancy?",
        a: "Gas Safety (CP12) and 5-year EICR certificates must never lapse during a tenancy—you must book renewals before the expiry date and send copies to your tenant within 28 days. An EPC only needs renewing if it expires before you market the property to a new tenant or when required for database registration."
      },
      {
        q: "Are landlords legally required to do a Legionella risk assessment?",
        a: "Yes. Under health and safety law, landlords have a legal duty to assess and control the risk of exposure to Legionella bacteria in hot and cold water systems. For most standard domestic properties with combi boilers and regular water usage, a straightforward written risk assessment completed by the landlord at tenant changeover is sufficient."
      }
    ]
  },
  {
    slug: "how-to-choose-a-letting-agent-checklist",
    menuLabel: "Choosing a letting agent",
    title:
      "How to Choose a Letting Agent in England: A Landlord’s Vetting Checklist",
    seoTitle:
      "How to Choose a Letting Agent in England: Landlord Vetting Checklist (2027) | SimplifyLet",
    description:
      "A plain-English checklist for landlords in England comparing letting agents: mandatory redress & CMP checks, hidden fee traps, Renters' Rights Act compliance, and questions to ask before signing.",
    category: "Property Management",
    readingTime: "9 min read",
    summary:
      "A 10-point vetting checklist for landlords in England: mandatory redress and Client Money Protection checks, hidden fee and repair mark-up traps, Renters' Rights Act readiness and contract exit terms.",
    intro:
      "Handing your rental property to a letting agent should save you time and protect you from compliance mistakes—not create new disputes over hidden fees, slow repairs, or missed legal deadlines. Under the Renters' Rights Act 2026 and the regional Private Rented Sector (PRS) database rollout, landlords remain legally liable if their agent breaks the rules. A plain-English guide and 10-point vetting checklist for landlords in England: the mandatory legal registrations every agent must hold, the contract clauses to watch out for, and what to ask before signing terms of business. An independent guide, not part of GOV.UK.",
    glanceTitle: "At a glance: choosing a letting agent in England",
    atAGlance: [
      {
        label: "You stay legally responsible",
        value:
          "Even with a “full management” contract, local council fines and tribunal penalties for missing certificates, unserved notices, or unprotected deposits fall on you as the landlord."
      },
      {
        label: "Mandatory legal memberships",
        value:
          "Never instruct an agent in England unless you have verified their Property Redress Scheme membership and Client Money Protection (CMP) certificate."
      },
      {
        label: "Watch the small print",
        value:
          "Check renewal fee clauses, exit notice periods, and contractor mark-ups before signing an agency agreement."
      }
    ],
    sections: [
      {
        id: "service-levels",
        title: "Service levels: What are you actually paying for?",
        blocks: [
          {
            type: "p",
            text: "Most high-street and online letting agents in England offer three tiers. Knowing which level you need prevents paying 12% + VAT for tasks you could easily handle yourself."
          },
          {
            type: "table",
            caption: "Letting agent service levels and typical fees in England",
            headers: [
              "Service tier",
              "Typical fee (England)",
              "What the agent usually handles",
              "What stays with you"
            ],
            rows: [
              [
                "1. Tenant-Find Only (Let Only)",
                "£400 – £900 + VAT (or 3–4 weeks' rent)",
                "Advertising, viewings, referencing, Right to Rent check, drafting periodic tenancy agreement, initial deposit registration.",
                "Monthly rent collection, repairs, annual safety renewals, serving notices, check-out."
              ],
              [
                "2. Rent Collection",
                "6% – 9% + VAT of monthly rent",
                "Everything in Tenant-Find, plus monthly rent chasing, statements, and arrears follow-up.",
                "Day-to-day repairs, property inspections, certificate renewals."
              ],
              [
                "3. Full Management",
                "10% – 15% + VAT of monthly rent (plus setup fees)",
                "Everything above, plus coordinating repairs, routine inspections, certificate renewals, and check-out.",
                "Paying for repairs, landlord insurance, mortgage, final decisions on rent/possession."
              ]
            ]
          }
        ]
      },
      {
        id: "vetting-checklist",
        title: "10-point letting agent vetting checklist (before you sign)",
        blocks: [
          {
            type: "p",
            text: "Use this checklist when interviewing two or three local agents or comparing online platforms. Do not rely on sales promises—verify every item in writing."
          },
          {
            type: "h3",
            text: "Part A: Mandatory legal & financial protections"
          },
          {
            type: "checklist",
            items: [
              "**Verify Property Redress Scheme membership:** By law in England, every letting agent must belong to either The Property Ombudsman (TPO) or the Property Redress Scheme (PRS). Search the agent's company name directly on the scheme's online member register.",
              "**Check Client Money Protection (CMP) certification:** If the agent collects rent or deposits on your behalf, they must belong to an approved CMP scheme (such as Propertymark, Safeagent, Client Money Protect, or UKALA) and display their certificate on their website and in their office.",
              "**Confirm how tenant deposits are protected:** Ask which government-approved scheme they use (DPS, MyDeposits, or TDS), whether they hold the deposit (insured) or transfer it to a custodial scheme, and confirm they serve the full Prescribed Information within 30 calendar days."
            ]
          },
          {
            type: "h3",
            text: "Part B: Renters' Rights Act 2026 & compliance readiness"
          },
          {
            type: "checklist",
            items: [
              "**Ask how they handle Renters' Rights Act compliance:** Confirm they use up-to-date assured periodic tenancy written terms (not outdated fixed-term AST templates), understand the ban on rental bidding wars, and know the 28-day deadline for responding to tenant pet requests.",
              "**Check their Landlord Database support:** Ask whether they will help prepare or verify your Gas Safety (CP12), EICR, and EPC evidence for England's “Register your rental property” database—and remember that you, not the agent, remain legally responsible for ensuring your property is registered on time.",
              "**Verify Right to Rent & referencing standards:** Ask what checks they run (credit check, employer reference, previous landlord reference, Home Office Right to Rent check) and whether their referencing meets the criteria for Rent Guarantee Insurance."
            ]
          },
          {
            type: "h3",
            text: "Part C: Fees, repairs & contract exit terms"
          },
          {
            type: "checklist",
            items: [
              "**Get a complete, written fee schedule (including VAT):** Under the Consumer Rights Act 2015, agents must publish all landlord fees clearly including VAT. Ask specifically about tenancy setup and administration fees, inventory and check-in/check-out fees, annual certificate arrangement fees (do they charge an admin fee on top of the Gas Safe engineer's invoice?), and renewal fees — under rolling periodic tenancies, ensure you are not charged “tenancy renewal fees” every 12 months when no new fixed term is signed.",
              "**Check their contractor repair mark-up & spending limit:** Ask what their single-repair spending limit is before they must seek your written approval (typically £150–£250), whether they add a commission or percentage mark-up (often 10%–15%) onto contractor invoices, and confirm you can nominate your own trusted local tradespeople.",
              "**Ask about property inspections & repair reporting:** How often do they inspect the property (e.g., every 6 months), do they send timestamped photo reports, and how do tenants log repairs (an online portal with an audit trail is far safer than informal phone calls)?",
              "**Read the termination & notice clause before signing:** Check how much notice you must give to cancel management if service is poor (aim for 1 to 2 months' notice), and check whether the contract tries to charge an ongoing “commission for as long as the tenant remains” even after you terminate their management service."
            ]
          }
        ]
      },
      {
        id: "red-flags",
        title: "5 red flags to walk away from",
        blocks: [
          {
            type: "ul",
            items: [
              "**No CMP certificate visible on their website:** Operating without Client Money Protection when holding rent is unlawful in England.",
              "**Outdated contract templates:** If an agent talks about “6-month or 12-month fixed terms” or “serving a Section 21 notice”, their paperwork has not been updated for the Renters' Rights Act 2026.",
              "**Vague answers on contractor mark-ups:** Good agents are transparent about how tradespeople are billed and happily share original contractor invoices.",
              "**Lock-in “tail” commissions:** Clauses that force you to pay management or renewal fees indefinitely after you sack the agent are a common source of landlord disputes.",
              "**High-pressure upfront discounts:** A low headline management percentage (e.g., 7% + VAT) often hides steep setup, inspection, inventory, and Form 4A notice fees."
            ]
          }
        ]
      },
      {
        id: "sources",
        title: "Official GOV.UK sources & useful tools",
        blocks: [
          {
            type: "ul",
            items: [
              "[GOV.UK: Renting out your property — using a letting agent](https://www.gov.uk/renting-out-a-property/using-a-letting-agent)",
              "[GOV.UK: Redress schemes for lettings agency work](https://www.gov.uk/government/publications/lettings-agents-and-property-managers-redress-schemes)",
              "[GOV.UK: Client Money Protection schemes for property agents](https://www.gov.uk/client-money-protection-scheme-property-agents)",
              "[SimplifyLet Free Landlord Registration & Compliance Checklist](/index.html#signup)",
              "[SimplifyLet Costs of Being a Landlord in England (2026/27)](/guides/costs-of-being-a-landlord-england/)"
            ]
          },
          {
            type: "p",
            text: "General information for landlords in England, not legal or financial advice. Always read an agent's Terms of Business carefully and check GOV.UK for current statutory rules."
          }
        ]
      }
    ],
    faqs: [
      {
        q: "If my letting agent misses a safety certificate or deposit deadline, who gets fined?",
        a: "You do. Under English housing law, statutory duties for Gas Safety (CP12), 5-year EICRs, deposit protection, and Landlord Database registration rest legally with the landlord. While you may be able to pursue a negligent agent through their Property Redress Scheme for financial loss, the council penalty or tribunal claim is served against you."
      },
      {
        q: "Can I use a letting agent just to find a tenant and manage the property myself?",
        a: "Yes. Choosing a Tenant-Find Only service (or using an online listing/referencing platform) lets you outsource marketing and vetting while keeping full control over monthly rent, repairs, and compliance—saving roughly £1,500 to £2,500+ per year in ongoing management fees."
      },
      {
        q: "How do I switch letting agents if I am unhappy with their service?",
        a: "Check your signed Terms of Business for the required termination notice period (usually 1 to 3 months) and any exit fee. Serve written termination notice, notify your tenant in writing where future rent should be paid, and instruct the outgoing agent to transfer the tenancy deposit protection, keys, signed tenancy agreement, and all current safety certificates to you or your new agent."
      }
    ]
  }
];

export function guideUrl(slug) {
  return `${SITE_ORIGIN}/guides/${slug}/`;
}

export function guidesHubUrl() {
  return `${SITE_ORIGIN}/guides/`;
}
