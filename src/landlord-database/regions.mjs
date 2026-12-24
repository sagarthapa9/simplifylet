// @ts-check

/**
 * Data for the SimplifyLet landlord database regional landing pages.
 * All figures and dates follow GOV.UK guidance, checked 19 December 2026.
 */

/** @typedef {{ area: string, councils: string[] }} CouncilGroup */
/** @typedef {{ title: string, body: string }} LicensingCallout */
/** @typedef {{ selective: string, additionalHmo: string }} CouncilLicensing */
/** @typedef {{ q: string, a: string }} Faq */

/**
 * @typedef {Object} Region
 * @property {string} slug
 * @property {string} name
 * @property {string} openDate
 * @property {string} deadlineDate
 * @property {CouncilGroup[]} councils
 * @property {string[]} cities
 * @property {LicensingCallout[]} licensing
 * @property {string} intro
 * @property {Faq[]} faqs
 */

export const SITE_ORIGIN = "https://simplifylet.co.uk";

export const RULES_CHECKED = "24 December 2026";

export const GOV_UK_SERVICE_URL =
  "https://www.gov.uk/register-your-rental-property";
export const GOV_UK_GUIDANCE_URL =
  "https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords";

export const FACTS = {
  fee: "£65 per property per year",
  feeDetail: "£65 per property, paid when you register and then annually. Not subject to VAT. Updates to your records are free.",
  updateRule: "Update the register within 28 days of any change or expiry.",
  penalty: "Penalties of up to £7,000 for failing to register; up to £40,000 or prosecution for false information or repeated or continuing breaches.",
  rolloutPeriod: "15 December 2026 to 14 November 2027"
};

export const CHECKLIST = [
  "A GOV.UK One Login account and your identity details (or the paper application route if you cannot use the online service).",
  "Your contact details, and for organisations your Companies House or Charity Commission number and details of directors, trustees or partners.",
  "Each property's address, type, number of bedrooms and current rental status.",
  "A correspondence address in England or Wales.",
  "Contact details for any managing agent, superior landlord or freeholder.",
  "Tenancy details, including the rent.",
  "Gas Safety certificate evidence, if the property has a gas supply.",
  "Electrical Installation Condition Report (EICR) evidence.",
  "Energy Performance Certificate (EPC) evidence.",
  "Any local licence details, such as an HMO licence, plus a way to pay the £65 fee for each property."
];

export const ELIGIBILITY = {
  occupied:
    "You must register yourself and each property that is let to tenants on an assured or regulated tenancy in England. During the rollout (15 December 2026 to 14 November 2027) you only need to register properties that are currently under let, or that become let during that period.",
  empty:
    "During the rollout you do not need to register a property that is empty. From 15 November 2027, when all landlords must be registered, unoccupied properties will need to be registered before they are marketed or advertised to let.",
  notes: [
    "Supported exempt accommodation is outside the registration requirement.",
    "Joint landlords must each register. One joint landlord registers the property and invites the others.",
    "If a property has an HMO licence, make one registration for the whole property.",
    "You must start the registration yourself and you remain responsible for it, even if a letting or managing agent helps. Agents cannot pay the property fee for you."
  ]
};

export const HUB_FAQS = [
  {
    q: "What is the landlord database and who has to register?",
    a: "The Register your rental property service is the government's national register for landlords and rental properties in England, introduced under the Renters' Rights Act. Private landlords, including companies and landlords living outside the UK, must register themselves and each occupied property they let on an assured or regulated tenancy. Scotland, Wales and Northern Ireland have separate arrangements."
  },
  {
    q: "When does my region have to register by?",
    a: "England is rolling out in nine regions with three-month windows. West Midlands: 15 December 2026 to 14 March 2027. East of England: 15 January to 14 April 2027. East Midlands: 15 February to 14 May 2027. South East: 15 March to 14 June 2027. Yorkshire and the Humber: 15 April to 14 July 2027. North West: 15 May to 14 August 2027. North East: 15 June to 14 September 2027. London: 15 July to 14 October 2027. South West: 15 August to 14 November 2027."
  },
  {
    q: "How much does it cost and is it a one-off fee?",
    a: "It costs £65 per property each year. You pay when you register each property and then renew annually; the fee is not subject to VAT. Landlord registration and updates to your records are free. During the rollout your fee is adjusted to disregard days before 15 November 2027."
  },
  {
    q: "Do I need to register an empty property?",
    a: "Not during the rollout: from 15 December 2026 to 14 November 2027 only properties currently under let, or that become let during that period, must be registered. After that, unoccupied properties must be registered before they are marketed or advertised to let."
  },
  {
    q: "What happens if I do not register or keep details up to date?",
    a: "You can be penalised up to £7,000 for failing to register yourself and your properties, and you must update any information that changes or expires within 28 days. Penalties can reach £40,000, or lead to prosecution, for knowingly or recklessly giving false information or for repeated or continuing breaches. Local authorities can also take enforcement action."
  }
];

/** @type {Region[]} */
export const REGIONS = [
  {
    slug: "west-midlands",
    name: "West Midlands",
    openDate: "15 December 2026",
    deadlineDate: "14 March 2027",
    councils: [
      {
        area: "West Midlands metropolitan boroughs",
        councils: [
          "Birmingham City Council",
          "Coventry City Council",
          "Dudley Metropolitan Borough Council",
          "Sandwell Metropolitan Borough Council",
          "Solihull Metropolitan Borough Council",
          "Walsall Metropolitan Borough Council",
          "City of Wolverhampton Council"
        ]
      },
      {
        area: "Staffordshire",
        councils: ["Staffordshire County Council", "Stoke-on-Trent City Council"]
      },
      {
        area: "Warwickshire",
        councils: ["Warwickshire County Council"]
      },
      {
        area: "Worcestershire",
        councils: ["Worcestershire County Council"]
      },
      {
        area: "Shropshire",
        councils: ["Shropshire Council"]
      },
      {
        area: "Herefordshire",
        councils: ["Herefordshire Council"]
      }
    ],
    cities: [
      "Birmingham",
      "Coventry",
      "Wolverhampton",
      "Stoke-on-Trent",
      "Worcester",
      "Dudley",
      "Walsall",
      "Hereford"
    ],
    licensing: [
      {
        title: "Birmingham selective licensing",
        body: "Birmingham City Council has used selective licensing for privately rented homes in designated wards. Designations are reviewed and can change, so check the current ward list on the council's website before assuming a separate licence is or is not needed."
      },
      {
        title: "Coventry selective licensing",
        body: "Coventry City Council also operates selective licensing in designated parts of the city. A council licence is separate from the national landlord database: where a designation applies you need both, and you still register the property on the GOV.UK service."
      }
    ],
    intro:
      "The West Midlands was the first region to open for landlord registration. Private landlords with occupied rental properties in the region can register from 15 December 2026 and must complete registration by 14 March 2027. This guide lists the 13 upper-tier and unitary councils that cover the region, its main rental cities, local licensing to check and a free pre-registration checklist.",
    faqs: [
      {
        q: "Do I need to register a rental property in Birmingham or Coventry?",
        a: "Yes, if you are a private landlord letting an occupied property in Birmingham, Coventry or anywhere else in the West Midlands on an assured or regulated tenancy. Register yourself and each property on GOV.UK by 14 March 2027 and pay the £65 annual fee for each property."
      },
      {
        q: "Which councils are in the West Midlands registration region?",
        a: "The region covers the seven West Midlands metropolitan boroughs (Birmingham, Coventry, Dudley, Sandwell, Solihull, Walsall and Wolverhampton), plus Staffordshire County Council and Stoke-on-Trent, Warwickshire, Worcestershire, Shropshire and Herefordshire councils."
      },
      {
        q: "Does a Birmingham selective licence replace the landlord database entry?",
        a: "No. Selective licensing and HMO licensing are local council schemes and are separate from the national Register your rental property service. If a local scheme applies to your property, you need the council licence as well as the database registration."
      },
      {
        q: "I jointly own a property in Wolverhampton. Who registers it?",
        a: "Joint landlords must each register. One joint landlord registers the property and invites the others to that property registration, and each landlord needs their own GOV.UK One Login account. The West Midlands window runs from 15 December 2026 to 14 March 2027."
      }
    ]
  },
  {
    slug: "east-of-england",
    name: "East of England",
    openDate: "15 January 2027",
    deadlineDate: "14 April 2027",
    councils: [
      {
        area: "Bedfordshire",
        councils: [
          "Bedford Borough Council",
          "Central Bedfordshire Council",
          "Luton Borough Council"
        ]
      },
      {
        area: "Cambridgeshire",
        councils: ["Cambridgeshire County Council", "Peterborough City Council"]
      },
      {
        area: "Essex",
        councils: [
          "Essex County Council",
          "Southend-on-Sea City Council",
          "Thurrock Council"
        ]
      },
      {
        area: "Hertfordshire",
        councils: ["Hertfordshire County Council"]
      },
      {
        area: "Norfolk",
        councils: ["Norfolk County Council"]
      },
      {
        area: "Suffolk",
        councils: ["Suffolk County Council"]
      }
    ],
    cities: [
      "Norwich",
      "Cambridge",
      "Ipswich",
      "Luton",
      "Peterborough",
      "Chelmsford",
      "Watford",
      "Colchester"
    ],
    licensing: [
      {
        title: "Luton selective licensing",
        body: "Luton Borough Council has used selective licensing for private rented housing in designated areas. Check the council's current designation map to see whether the property's address is covered and whether any exemption applies."
      },
      {
        title: "Peterborough selective licensing",
        body: "Peterborough City Council runs selective licensing in designated neighbourhoods. A selective licence is separate from the national database registration and from any mandatory HMO licence the property needs."
      }
    ],
    intro:
      "The East of England is the second region in the rollout. Landlords with occupied rental properties in Bedfordshire, Cambridgeshire, Essex, Hertfordshire, Norfolk or Suffolk can register from 15 January 2027 and have until 14 April 2027 to finish. This page sets out the 11 upper-tier and unitary councils involved, the main rental cities, local licensing checks and what to prepare before you start.",
    faqs: [
      {
        q: "Do I need to register a property in Norwich, Cambridge or Ipswich?",
        a: "Yes, if you let an occupied property in Norwich, Cambridge, Ipswich or anywhere else in the East of England to tenants on an assured or regulated tenancy. The East of England registration window runs from 15 January 2027 to 14 April 2027, and the fee is £65 per property per year."
      },
      {
        q: "Which councils and counties are covered in the East of England?",
        a: "The region covers Bedford, Central Bedfordshire and Luton; Cambridgeshire County Council and Peterborough; Essex County Council, Southend-on-Sea and Thurrock; and the county councils for Hertfordshire, Norfolk and Suffolk. District and borough councils within the two-tier counties handle local licensing, while registration uses the GOV.UK service."
      },
      {
        q: "What local licensing should landlords in Luton and Peterborough check?",
        a: "Both councils have used selective licensing in designated areas, and HMO licensing applies across England. Check the relevant council's current licence map for the property's address, because designations and exemptions change and a council licence does not replace the landlord database registration."
      },
      {
        q: "Do I register an HMO in Essex once or room by room?",
        a: "If the property has an HMO licence, make one registration for the whole property rather than one per room or tenancy. Include the tenancy details and the HMO licence information when you register, and keep the entry updated within 28 days of any change."
      }
    ]
  },
  {
    slug: "east-midlands",
    name: "East Midlands",
    openDate: "15 February 2027",
    deadlineDate: "14 May 2027",
    councils: [
      {
        area: "Derbyshire",
        councils: ["Derbyshire County Council", "Derby City Council"]
      },
      {
        area: "Leicestershire",
        councils: [
          "Leicestershire County Council",
          "Leicester City Council",
          "Rutland County Council"
        ]
      },
      {
        area: "Lincolnshire",
        councils: [
          "Lincolnshire County Council",
          "North Lincolnshire Council",
          "North East Lincolnshire Council"
        ]
      },
      {
        area: "Northamptonshire",
        councils: [
          "North Northamptonshire Council",
          "West Northamptonshire Council"
        ]
      },
      {
        area: "Nottinghamshire",
        councils: ["Nottinghamshire County Council", "Nottingham City Council"]
      }
    ],
    cities: [
      "Nottingham",
      "Leicester",
      "Derby",
      "Northampton",
      "Lincoln",
      "Chesterfield",
      "Mansfield",
      "Kettering"
    ],
    licensing: [
      {
        title: "Nottingham selective licensing",
        body: "Nottingham City Council has a long-running selective licensing scheme covering designated parts of the city. Check whether the property's address falls inside a current designation, and remember the separate landlord database registration still applies."
      },
      {
        title: "Leicester selective licensing",
        body: "Leicester City Council operates selective licensing in designated areas of the city. Designations are time-limited and reviewed, so confirm the current position on the council's website before paying for or relying on a licence."
      }
    ],
    intro:
      "The East Midlands is the third region to open. Registration for occupied rental properties in Derbyshire, Leicestershire, Lincolnshire, Northamptonshire and Nottinghamshire runs from 15 February 2027 to 14 May 2027. Here you will find the 12 upper-tier and unitary councils that cover the region, its largest rental markets, local licensing to check and a free pre-registration checklist.",
    faqs: [
      {
        q: "When do Nottingham and Leicester landlords have to register?",
        a: "Landlords with occupied rental properties in Nottingham, Leicester or elsewhere in the East Midlands can register from 15 February 2027 and must be registered by 14 May 2027. Each property costs £65 a year, and your records must be updated within 28 days of a change."
      },
      {
        q: "Which councils make up the East Midlands region?",
        a: "The region includes Derbyshire County Council and Derby; Leicestershire County Council, Leicester and Rutland; Lincolnshire County Council, North Lincolnshire and North East Lincolnshire; North Northamptonshire and West Northamptonshire; and Nottinghamshire County Council with Nottingham City Council."
      },
      {
        q: "I rent out an HMO in Nottingham. Is a selective licence enough?",
        a: "No. A selective licence or HMO licence from Nottingham City Council is separate from the national register. You still need to register yourself and the property on GOV.UK, making one property registration for the whole HMO, and include the licence details."
      },
      {
        q: "Does a landlord in Northamptonshire pay one fee for several properties?",
        a: "No. The £65 annual fee is charged per property and each property is paid for separately, although all your properties share one renewal date set a year after you register your first property. Landlord registration and updates to your details are free."
      }
    ]
  },
  {
    slug: "south-east",
    name: "South East",
    openDate: "15 March 2027",
    deadlineDate: "14 June 2027",
    councils: [
      {
        area: "Berkshire",
        councils: [
          "Bracknell Forest Council",
          "Reading Borough Council",
          "Slough Borough Council",
          "West Berkshire Council",
          "Windsor and Maidenhead Borough Council",
          "Wokingham Borough Council"
        ]
      },
      {
        area: "Buckinghamshire",
        councils: ["Buckinghamshire Council"]
      },
      {
        area: "East Sussex",
        councils: ["East Sussex County Council", "Brighton & Hove City Council"]
      },
      {
        area: "Hampshire",
        councils: [
          "Hampshire County Council",
          "Southampton City Council",
          "Portsmouth City Council",
          "Isle of Wight Council"
        ]
      },
      {
        area: "Kent",
        councils: ["Kent County Council", "Medway Council"]
      },
      {
        area: "Oxfordshire",
        councils: ["Oxfordshire County Council"]
      },
      {
        area: "Surrey",
        councils: ["Surrey County Council"]
      },
      {
        area: "West Sussex",
        councils: ["West Sussex County Council"]
      },
      {
        area: "Milton Keynes",
        councils: ["Milton Keynes City Council"]
      }
    ],
    cities: [
      "Southampton",
      "Portsmouth",
      "Brighton and Hove",
      "Reading",
      "Oxford",
      "Milton Keynes",
      "Slough",
      "Canterbury"
    ],
    licensing: [
      {
        title: "Southampton selective licensing",
        body: "Southampton City Council has operated selective licensing for private rented homes in designated wards. Check the council's current scheme areas and exemptions, because a local licence is separate from the national landlord database."
      },
      {
        title: "Slough selective licensing",
        body: "Slough Borough Council has used selective licensing to cover designated parts of the town. Confirm the current designation, fees and any HMO additional licensing on the council's website before letting or re-letting a property."
      }
    ],
    intro:
      "The South East is the fourth region in the rollout, covering Berkshire, Buckinghamshire, East Sussex, Hampshire, Kent, Oxfordshire, Surrey, West Sussex and Milton Keynes. Landlords with occupied rental properties can register from 15 March 2027 and must be registered by 14 June 2027. This page lists the 19 upper-tier and unitary councils in the region, its main rental cities, local licensing to check and a free checklist to prepare.",
    faqs: [
      {
        q: "When is the registration deadline for Brighton, Southampton and Portsmouth landlords?",
        a: "The South East registration window opens on 15 March 2027 and closes on 14 June 2027. Landlords letting occupied properties in Brighton and Hove, Southampton, Portsmouth or anywhere else in the region must register themselves and each property by that date and pay £65 per property a year."
      },
      {
        q: "Which councils are covered by the South East region page?",
        a: "It covers the six Berkshire unitaries (Bracknell Forest, Reading, Slough, West Berkshire, Windsor and Maidenhead, Wokingham), Buckinghamshire, East Sussex County Council and Brighton and Hove, Hampshire County Council with Southampton, Portsmouth and the Isle of Wight, Kent County Council and Medway, Oxfordshire, Surrey, West Sussex and Milton Keynes."
      },
      {
        q: "My tenant moved out in February 2027. Do I register the empty Reading flat?",
        a: "During the rollout, from 15 December 2026 to 14 November 2027, you only need to register properties that are currently under let or become let during that period. An empty flat does not need registering yet, but it will need to be registered before it is marketed or advertised to let after 15 November 2027."
      },
      {
        q: "What happens if a safety certificate expires after I register in Surrey?",
        a: "You must update any information that changes or expires within 28 days of the change or expiry, including safety certificates and occupancy details. Updating your records is free; you only pay the £65 annual fee per property at registration and renewal."
      }
    ]
  },
  {
    slug: "yorkshire-and-humber",
    name: "Yorkshire and the Humber",
    openDate: "15 April 2027",
    deadlineDate: "14 July 2027",
    councils: [
      {
        area: "North Yorkshire and York",
        councils: ["North Yorkshire Council", "City of York Council"]
      },
      {
        area: "East Riding and the Humber",
        councils: [
          "East Riding of Yorkshire Council",
          "Kingston upon Hull City Council",
          "North Lincolnshire Council",
          "North East Lincolnshire Council"
        ]
      },
      {
        area: "West Yorkshire",
        councils: [
          "Bradford Council",
          "Calderdale Council",
          "Kirklees Council",
          "Leeds City Council",
          "Wakefield Council"
        ]
      },
      {
        area: "South Yorkshire",
        councils: [
          "Barnsley Council",
          "Doncaster Council",
          "Rotherham Council",
          "Sheffield City Council"
        ]
      }
    ],
    cities: [
      "Leeds",
      "Sheffield",
      "Bradford",
      "Hull",
      "York",
      "Huddersfield",
      "Doncaster",
      "Wakefield"
    ],
    licensing: [
      {
        title: "Leeds selective licensing",
        body: "Leeds City Council has introduced selective licensing for privately rented homes in designated areas of the city. Check the current designation map for the property's postcode, because a council licence is separate from the landlord database requirement."
      },
      {
        title: "Hull selective licensing",
        body: "Hull City Council (Kingston upon Hull) has used selective licensing in designated neighbourhoods. Confirm current scheme boundaries and exemptions with the council, and check whether any HMO licence also applies."
      }
    ],
    intro:
      "Yorkshire and the Humber opens for landlord registration on 15 April 2027, giving landlords in West Yorkshire, South Yorkshire, North Yorkshire, York and the Humber until 14 July 2027 to register occupied rental properties. This page covers the 15 upper-tier and unitary councils across the region, its major rental cities, local licensing to check and the documents to gather before registering.",
    faqs: [
      {
        q: "Do Leeds and Sheffield landlords need to register by 14 July 2027?",
        a: "Yes. Landlords with occupied rental properties in Leeds, Sheffield, Bradford, Hull or anywhere else in Yorkshire and the Humber can register from 15 April 2027 and must complete registration by 14 July 2027, paying £65 per property per year."
      },
      {
        q: "Which councils are included in Yorkshire and the Humber?",
        a: "The region covers North Yorkshire Council and York, East Riding of Yorkshire, Hull, North Lincolnshire and North East Lincolnshire, the five West Yorkshire councils (Bradford, Calderdale, Kirklees, Leeds and Wakefield) and the four South Yorkshire councils (Barnsley, Doncaster, Rotherham and Sheffield)."
      },
      {
        q: "Are North Lincolnshire and North East Lincolnshire in this region?",
        a: "Yes. For this rollout they sit with the rest of Yorkshire and the Humber, so properties in Scunthorpe, Grimsby and Cleethorpes share the 15 April 2027 to 14 July 2027 registration window rather than the East Midlands dates."
      },
      {
        q: "What should I have ready before registering a property in Bradford?",
        a: "Have your GOV.UK One Login and contact details, the property address and rental status, tenancy and rent details, Gas Safety evidence if there is a gas supply, an EICR, an EPC, any HMO or selective licence information and a way to pay the £65 fee for each property."
      }
    ]
  },
  {
    slug: "north-west",
    name: "North West",
    openDate: "15 May 2027",
    deadlineDate: "14 August 2027",
    councils: [
      {
        area: "Cumbria",
        councils: ["Cumberland Council", "Westmorland and Furness Council"]
      },
      {
        area: "Lancashire",
        councils: [
          "Lancashire County Council",
          "Blackburn with Darwen Borough Council",
          "Blackpool Council"
        ]
      },
      {
        area: "Greater Manchester",
        councils: [
          "Bolton Council",
          "Bury Council",
          "Manchester City Council",
          "Oldham Council",
          "Rochdale Borough Council",
          "Salford City Council",
          "Stockport Metropolitan Borough Council",
          "Tameside Metropolitan Borough Council",
          "Trafford Council",
          "Wigan Council"
        ]
      },
      {
        area: "Merseyside",
        councils: [
          "Knowsley Council",
          "Liverpool City Council",
          "Sefton Council",
          "St Helens Borough Council",
          "Wirral Council"
        ]
      },
      {
        area: "Cheshire",
        councils: [
          "Cheshire East Council",
          "Cheshire West and Chester Council",
          "Halton Borough Council",
          "Warrington Borough Council"
        ]
      }
    ],
    cities: [
      "Manchester",
      "Liverpool",
      "Salford",
      "Preston",
      "Blackpool",
      "Chester",
      "Warrington",
      "Bolton"
    ],
    licensing: [
      {
        title: "Liverpool selective licensing",
        body: "Liverpool City Council has run a selective licensing scheme across designated areas of the city. Check the current position and any HMO additional licensing on the council's website, and remember the national database registration is separate."
      },
      {
        title: "Blackpool selective licensing",
        body: "Blackpool Council operates selective licensing in designated parts of the town. Designations and fees can change, so confirm whether the property is covered and whether any HMO licence is also required before letting."
      }
    ],
    intro:
      "The North West registration window runs from 15 May 2027 to 14 August 2027. Private landlords with occupied rental properties in Greater Manchester, Merseyside, Lancashire, Cheshire and Cumbria must register themselves and each property by the deadline. This guide lists all 24 upper-tier and unitary councils in the region, its main rental cities, local licensing to check and a free pre-registration checklist.",
    faqs: [
      {
        q: "When is the landlord database deadline for Manchester and Liverpool?",
        a: "Landlords with occupied rental properties in Manchester, Liverpool, Salford or elsewhere in the North West can register from 15 May 2027 and must be registered by 14 August 2027. The annual fee is £65 per property, and updates to your details are free."
      },
      {
        q: "Which councils are in the North West registration region?",
        a: "The region covers Cumberland and Westmorland and Furness in Cumbria; Lancashire County Council, Blackburn with Darwen and Blackpool; the ten Greater Manchester councils; the five Merseyside councils; and Cheshire East, Cheshire West and Chester, Halton and Warrington."
      },
      {
        q: "Does a selective licence in Liverpool cover the landlord database entry?",
        a: "No. Liverpool's selective licensing and HMO licensing are council schemes. The landlord database is a separate national registration on GOV.UK, so a landlord with a selective-licensed property still needs to register the property and pay the £65 annual fee."
      },
      {
        q: "I live in Liverpool and let a flat in Manchester through an agent. Who registers?",
        a: "You do. The landlord must start the registration and remains responsible for it, and an agent cannot pay the property fee for you. Your agent can give you the tenancy and health and safety information you need for the registration."
      }
    ]
  },
  {
    slug: "north-east",
    name: "North East",
    openDate: "15 June 2027",
    deadlineDate: "14 September 2027",
    councils: [
      {
        area: "Northumberland",
        councils: ["Northumberland County Council"]
      },
      {
        area: "Tyne and Wear",
        councils: [
          "Newcastle City Council",
          "North Tyneside Council",
          "South Tyneside Council",
          "Gateshead Council",
          "Sunderland City Council"
        ]
      },
      {
        area: "County Durham",
        councils: ["Durham County Council"]
      },
      {
        area: "Tees Valley",
        councils: [
          "Darlington Borough Council",
          "Hartlepool Borough Council",
          "Stockton-on-Tees Borough Council",
          "Middlesbrough Council",
          "Redcar and Cleveland Borough Council"
        ]
      }
    ],
    cities: [
      "Newcastle upon Tyne",
      "Sunderland",
      "Durham",
      "Middlesbrough",
      "Darlington",
      "Gateshead",
      "Stockton-on-Tees",
      "Hartlepool"
    ],
    licensing: [
      {
        title: "Middlesbrough selective licensing",
        body: "Middlesbrough Council has used selective licensing for private rented homes in designated wards. Check the current ward list and any exemptions on the council's website, as a selective licence is separate from the national landlord database entry."
      },
      {
        title: "HMO licensing across the North East",
        body: "Mandatory HMO licensing applies in every English council area, and councils such as Newcastle, Sunderland and Gateshead can also run additional or selective licensing schemes. Check the property's council before letting an HMO or shared house."
      }
    ],
    intro:
      "The North East opens for landlord registration on 15 June 2027 and closes on 14 September 2027. Occupied rental properties in Northumberland, Tyne and Wear, County Durham and the Tees Valley must be registered by the deadline, with £65 payable per property each year. This page lists the 12 upper-tier and unitary councils in the region, its main rental cities, local licensing checks and what to prepare before you register.",
    faqs: [
      {
        q: "When do Newcastle and Sunderland landlords have to register?",
        a: "Landlords with occupied rental properties in Newcastle upon Tyne, Sunderland, Gateshead or anywhere else in the North East can register from 15 June 2027 and must be registered by 14 September 2027, paying £65 per property per year."
      },
      {
        q: "Which councils are covered in the North East region?",
        a: "The region covers Northumberland County Council, the five Tyne and Wear councils (Newcastle, North Tyneside, South Tyneside, Gateshead and Sunderland), Durham County Council and the five Tees Valley councils (Darlington, Hartlepool, Stockton-on-Tees, Middlesbrough and Redcar and Cleveland)."
      },
      {
        q: "Does a Middlesbrough selective licence count as registering on the landlord database?",
        a: "No. Middlesbrough's selective licensing scheme is a local council licence and is separate from the national register. Where a local scheme applies, keep the council licence and also register yourself and the property on GOV.UK."
      },
      {
        q: "What does it cost to register several properties in Durham?",
        a: "The annual service fee is £65 for each property, paid separately for every property when you register and then each year at renewal. The fee is not subject to VAT and updating your landlord or property records is free."
      }
    ]
  },
  {
    slug: "london",
    name: "London",
    openDate: "15 July 2027",
    deadlineDate: "14 October 2027",
    councils: [
      {
        area: "Inner London boroughs",
        councils: [
          "Camden London Borough Council",
          "City of London Corporation",
          "Hackney London Borough Council",
          "Hammersmith and Fulham London Borough Council",
          "Haringey London Borough Council",
          "Islington London Borough Council",
          "Kensington and Chelsea Royal Borough Council",
          "Lambeth London Borough Council",
          "Lewisham London Borough Council",
          "Newham London Borough Council",
          "Southwark London Borough Council",
          "Tower Hamlets London Borough Council",
          "Wandsworth London Borough Council",
          "Westminster City Council"
        ]
      },
      {
        area: "Outer London boroughs",
        councils: [
          "Barking and Dagenham London Borough Council",
          "Barnet London Borough Council",
          "Bexley London Borough Council",
          "Brent London Borough Council",
          "Bromley London Borough Council",
          "Croydon London Borough Council",
          "Ealing London Borough Council",
          "Enfield London Borough Council",
          "Greenwich London Borough Council",
          "Harrow London Borough Council",
          "Havering London Borough Council",
          "Hillingdon London Borough Council",
          "Hounslow London Borough Council",
          "Kingston upon Thames Royal Borough Council",
          "Merton London Borough Council",
          "Redbridge London Borough Council",
          "Richmond upon Thames London Borough Council",
          "Sutton London Borough Council",
          "Waltham Forest London Borough Council"
        ]
      }
    ],
    cities: [
      "Croydon",
      "Hackney",
      "Tower Hamlets",
      "Newham",
      "Lambeth",
      "Southwark",
      "Haringey",
      "Waltham Forest"
    ],
    licensing: [
      {
        title: "Newham selective licensing",
        body: "Newham Council runs a large selective licensing scheme covering much of the borough, alongside HMO and additional licensing. Check the council's property licensing map for the postcode, because local licensing is separate from the landlord database registration."
      },
      {
        title: "Waltham Forest selective licensing",
        body: "Waltham Forest Council operates selective licensing across designated parts of the borough and has its own property licence checking service. Confirm the current designation and any HMO licence requirement before letting or re-letting."
      }
    ],
    intro:
      "London opens for landlord registration on 15 July 2027 and landlords must be registered by 14 October 2027. The region covers all 32 London boroughs plus the City of London, and occupied rental properties in every one of them must be on the national register by the deadline. This guide lists the councils, the main rental areas, local licensing to check and a free pre-registration checklist.",
    faqs: [
      {
        q: "When is the landlord database deadline for London landlords?",
        a: "The London registration window runs from 15 July 2027 to 14 October 2027. Private landlords letting occupied properties in any London borough, from Croydon to Camden, must register themselves and each property by 14 October 2027 and pay £65 per property a year."
      },
      {
        q: "Which councils are included in the London region?",
        a: "All 32 London boroughs plus the City of London. That includes inner boroughs such as Hackney, Tower Hamlets, Newham, Lambeth and Southwark, and outer boroughs such as Croydon, Barnet, Ealing, Waltham Forest and Hillingdon."
      },
      {
        q: "I rent out a flat in Tower Hamlets. Which licensing schemes might apply?",
        a: "Alongside the national landlord database, Tower Hamlets and many other London boroughs run HMO, additional and selective licensing schemes in designated areas. Each borough sets its own designations, so check the property's council's licensing pages directly."
      },
      {
        q: "Does the 28-day update rule apply to London landlords too?",
        a: "Yes. Wherever the property is in England, you must update any information that changes or expires within 28 days, including your contact details, occupancy and safety certificates. Updating your records is free, and incomplete registrations risk being deactivated."
      }
    ]
  },
  {
    slug: "south-west",
    name: "South West",
    openDate: "15 August 2027",
    deadlineDate: "14 November 2027",
    councils: [
      {
        area: "Bristol, Bath and surrounding area",
        councils: [
          "Bath and North East Somerset Council",
          "Bristol City Council",
          "North Somerset Council",
          "South Gloucestershire Council"
        ]
      },
      {
        area: "Cornwall",
        councils: ["Cornwall Council"]
      },
      {
        area: "Devon",
        councils: [
          "Devon County Council",
          "Plymouth City Council",
          "Torbay Council"
        ]
      },
      {
        area: "Dorset",
        councils: [
          "Dorset Council",
          "Bournemouth, Christchurch and Poole Council"
        ]
      },
      {
        area: "Gloucestershire",
        councils: ["Gloucestershire County Council"]
      },
      {
        area: "Somerset",
        councils: ["Somerset Council"]
      },
      {
        area: "Wiltshire",
        councils: ["Wiltshire Council", "Swindon Borough Council"]
      }
    ],
    cities: [
      "Bristol",
      "Plymouth",
      "Exeter",
      "Bournemouth",
      "Bath",
      "Gloucester",
      "Cheltenham",
      "Swindon"
    ],
    licensing: [
      {
        title: "Bristol selective licensing",
        body: "Bristol City Council has used selective licensing for private rented homes in designated areas of the city. Check the council's current area map and exemptions, because a local licence sits alongside rather than replaces the landlord database entry."
      },
      {
        title: "HMO licensing in the South West",
        body: "Mandatory HMO licensing applies across England, and councils such as Plymouth, Exeter and Bournemouth, Christchurch and Poole may also run additional or selective licensing schemes. Check the council for the property's address before letting a shared house."
      }
    ],
    intro:
      "The South West is the final region in the rollout. Occupied rental properties in Bristol, Bath, Cornwall, Devon, Dorset, Gloucestershire, Somerset and Wiltshire can be registered from 15 August 2027 and must be registered by 14 November 2027, which also completes the national rollout. This page lists the 14 upper-tier and unitary councils in the region, its major rental cities, local licensing to check and a free checklist.",
    faqs: [
      {
        q: "When is the registration deadline for Bristol, Plymouth and Exeter landlords?",
        a: "The South West registration window opens on 15 August 2027 and closes on 14 November 2027. Private landlords with occupied rental properties in Bristol, Plymouth, Exeter or anywhere else in the region must register themselves and each property by 14 November 2027 and pay £65 per property a year."
      },
      {
        q: "Which councils are in the South West registration region?",
        a: "The region covers Bath and North East Somerset, Bristol, North Somerset, South Gloucestershire, Cornwall, Devon County Council with Plymouth and Torbay, Dorset Council, Bournemouth, Christchurch and Poole, Gloucestershire County Council, Somerset Council, Wiltshire Council and Swindon Borough Council."
      },
      {
        q: "After 14 November 2027, do empty properties need registering in the South West?",
        a: "Yes. Once the rollout finishes on 14 November 2027 all landlords must be registered, and an unoccupied property will need to be registered before it is marketed or advertised to let. During the rollout only occupied properties, or those that become let, needed registration."
      },
      {
        q: "Does a Bristol selective licence replace the national registration?",
        a: "No. Bristol City Council's selective licensing is a local scheme. The national landlord database is a separate requirement run through GOV.UK, so a landlord whose property is in a selective licensing area still registers on the service and pays the annual fee."
      }
    ]
  }
];

const CHECK_LICENSING = "Check current designation";

/** @type {CouncilLicensing} */
const COUNTY_COUNCIL_LICENSING = {
  selective: "Not a licensing authority — district/borough councils license",
  additionalHmo: "District/borough councils handle additional HMO licensing"
};

/**
 * Local licensing notes for the councils listed on each regional page.
 * Values describe schemes the council has operated or consulted on; scheme
 * areas, exemptions and designations change frequently, so the pages tell
 * landlords to confirm the current position with the council before acting.
 * Councils not listed here default to "Check current designation".
 * @type {Record<string, CouncilLicensing>}
 */
export const COUNCIL_LICENSING = {
  // West Midlands
  "Birmingham City Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Coventry City Council": {
    selective: "Selective licensing in designated parts",
    additionalHmo: CHECK_LICENSING
  },
  "Sandwell Metropolitan Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Walsall Metropolitan Borough Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "City of Wolverhampton Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Stoke-on-Trent City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  // East of England
  "Luton Borough Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Peterborough City Council": {
    selective: "Selective licensing in designated neighbourhoods",
    additionalHmo: CHECK_LICENSING
  },
  "Southend-on-Sea City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Thurrock Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  // East Midlands
  "Derby City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Leicester City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Nottingham City Council": {
    selective: "Selective licensing in designated parts",
    additionalHmo: CHECK_LICENSING
  },
  // South East
  "Reading Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Slough Borough Council": {
    selective: "Selective licensing in designated parts",
    additionalHmo: CHECK_LICENSING
  },
  "Southampton City Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Portsmouth City Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  // Yorkshire and the Humber
  "Kingston upon Hull City Council": {
    selective: "Selective licensing in designated neighbourhoods",
    additionalHmo: CHECK_LICENSING
  },
  "Leeds City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  // North West
  "Blackburn with Darwen Borough Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Blackpool Council": {
    selective: "Selective licensing in designated parts",
    additionalHmo: CHECK_LICENSING
  },
  "Bolton Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Oldham Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Rochdale Borough Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Salford City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  },
  "Liverpool City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: "Additional HMO licensing in designated areas"
  },
  // North East
  "Newcastle City Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Middlesbrough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  // London
  "Hackney London Borough Council": {
    selective: CHECK_LICENSING,
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Haringey London Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Islington London Borough Council": {
    selective: CHECK_LICENSING,
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Lewisham London Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Newham London Borough Council": {
    selective: "Selective licensing across much of the borough",
    additionalHmo: "Additional HMO licensing in designated areas"
  },
  "Tower Hamlets London Borough Council": {
    selective: CHECK_LICENSING,
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Brent London Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Croydon London Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Ealing London Borough Council": {
    selective: CHECK_LICENSING,
    additionalHmo: "Additional HMO licensing in designated wards"
  },
  "Redbridge London Borough Council": {
    selective: "Selective licensing in designated wards",
    additionalHmo: CHECK_LICENSING
  },
  "Waltham Forest London Borough Council": {
    selective: "Selective licensing across designated parts",
    additionalHmo: "Additional HMO licensing in designated areas"
  },
  // South West
  "Bristol City Council": {
    selective: "Selective licensing in designated areas",
    additionalHmo: CHECK_LICENSING
  }
};

/**
 * Licensing note for a named council in the regional tables.
 * @param {string} council
 * @returns {CouncilLicensing}
 */
export function getCouncilLicensing(council) {
  if (council.includes("County Council")) return COUNTY_COUNCIL_LICENSING;
  return COUNCIL_LICENSING[council] || { selective: CHECK_LICENSING, additionalHmo: CHECK_LICENSING };
}

/**
 * Region lookup by slug.
 * @param {string} slug
 * @returns {Region | undefined}
 */
export function getRegion(slug) {
  return REGIONS.find((region) => region.slug === slug);
}

/**
 * Total upper-tier and unitary councils listed for a region.
 * @param {Region} region
 * @returns {number}
 */
export function countCouncils(region) {
  return region.councils.reduce((sum, group) => sum + group.councils.length, 0);
}

/**
 * Regions after the West Midlands, in rollout order. Used for the homepage
 * "next upcoming" links (East of England then East Midlands).
 */
export const NEXT_UPCOMING_SLUGS = ["east-of-england", "east-midlands"];

// Guard against accidental edits breaking references in the generator/tests.
if (REGIONS.length !== 9) {
  throw new Error(`Expected 9 regions, found ${REGIONS.length}`);
}
if (new Set(REGIONS.map((region) => region.slug)).size !== REGIONS.length) {
  throw new Error("Region slugs must be unique");
}
