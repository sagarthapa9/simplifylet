"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const LANDING = path.join(ROOT, "landing");
const GUIDES_DIR = path.join(LANDING, "guides");

const EXPECTED_GUIDES = [
  {
    slug: "gas-safety-certificate-landlord-database",
    title:
      "Gas Safety Certificate (CP12) Rules for Landlords in England & the Landlord Database",
    timeframe: "12 months"
  },
  {
    slug: "eicr-electrical-safety-rules-landlords-england",
    title:
      "Landlord 5-Year Electrical Test (EICR) Rules in England (2026)",
    timeframe: "5 years"
  },
  {
    slug: "epc-rules-exemptions-landlord-database",
    title:
      "EPC Rules & Upcoming EPC Changes for Landlords in England",
    timeframe: "10 years"
  },
  {
    slug: "deposit-protection-prescribed-information-checklist",
    title:
      "Tenancy Deposit Protection Rules: 30-Day Deadline & Prescribed Information Checklist",
    timeframe: "30 calendar days"
  }
];

const TAX_GUIDE = {
  slug: "april-2027-landlord-tax-changes",
  title: "How the April 2027 Property Tax Changes Affect Landlords",
  seoTitle:
    "April 2027 Government Landlord Tax Hikes Explained (24% & 44%) | SimplifyLet",
  description:
    "From 6 April 2027, rental profit tax rates rise to 24%, 44% and 49% in England, Wales and Northern Ireland. See how the new rules, Section 24 relief and £30,000 MTD threshold affect self-managing landlords."
};

const RENTERS_RIGHTS_GUIDE = {
  slug: "renters-rights-act-2026-landlord-guide",
  title:
    "Renters' Rights Act 2026: What Self-Managing Landlords in England Must Do Now",
  seoTitle:
    "Renters' Rights Act 2026: Plain-English Landlord Guide (England) | SimplifyLet",
  description:
    "What the Renters' Rights Act means for self-managing landlords in England in 2026: no Section 21, periodic tenancies, Form 4A rent rules, Information Sheet fines and the new database."
};

const COSTS_GUIDE = {
  slug: "costs-of-being-a-landlord-england",
  title: "Costs of Being a Landlord in England (2026/27): Is It Still Worth It?",
  seoTitle:
    "Costs of Being a Landlord in England (2026/27): Is It Still Worth It? | SimplifyLet",
  description:
    "A plain-English breakdown of the real annual costs of being a landlord in England in 2026 and 2027—from safety certificates and the £65 database fee to the April 2027 24% & 44% tax rates."
};

const CERTIFICATES_GUIDE = {
  slug: "landlord-certificates-checklist-england",
  title:
    "Landlord Certificates Checklist: Every Certificate You Need in England (2026)",
  seoTitle:
    "Landlord Certificates Checklist: Every Certificate You Need in England (2026) | SimplifyLet",
  description:
    "A plain-English landlord certificates checklist for England: Gas Safety (CP12), 5-year EICR, EPC, smoke & CO alarms, and which certificates you must upload to the new Landlord Database."
};

const LETTING_AGENT_GUIDE = {
  slug: "how-to-choose-a-letting-agent-checklist",
  title:
    "How to Choose a Letting Agent in England: A Landlord’s Vetting Checklist",
  seoTitle:
    "How to Choose a Letting Agent in England: Landlord Vetting Checklist (2027) | SimplifyLet",
  description:
    "A plain-English checklist for landlords in England comparing letting agents: mandatory redress & CMP checks, hidden fee traps, Renters' Rights Act compliance, and questions to ask before signing."
};

const ALL_GUIDES = [
  RENTERS_RIGHTS_GUIDE,
  ...EXPECTED_GUIDES,
  TAX_GUIDE,
  COSTS_GUIDE,
  CERTIFICATES_GUIDE,
  LETTING_AGENT_GUIDE
];

const LAST_CHECKED = "Last checked against GOV.UK: January 2027";
const DISCLAIMER =
  "Independent guide for landlords in England, not part of GOV.UK. General information only, not legal or tax advice.";

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function guidePagePath(slug) {
  return path.join(GUIDES_DIR, slug, "index.html");
}

function hubPagePath() {
  return path.join(GUIDES_DIR, "index.html");
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractTitle(html) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/);
  return m ? decodeEntities(m[1].trim()) : null;
}

function extractMeta(html, name) {
  const re = new RegExp(
    `<meta\\s+(?:name|property)="${name}"\\s+content="([^"]*)"`,
    "i"
  );
  const m = html.match(re);
  return m ? decodeEntities(m[1]) : null;
}

function extractCanonical(html) {
  const m = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  return m ? m[1] : null;
}

function extractH1s(html) {
  return [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    decodeEntities(m[1].replace(/<[^>]+>/g, "").trim())
  );
}

function extractJsonLd(html) {
  const blocks = [
    ...html.matchAll(
      /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi
    )
  ];
  return blocks.map((m) => JSON.parse(m[1]));
}

function findGraphNode(html, type) {
  for (const doc of extractJsonLd(html)) {
    const graph = doc["@graph"] || [doc];
    for (const node of graph) {
      if (node["@type"] === type) return node;
    }
  }
  return null;
}

function getAllHrefs(html) {
  return [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) =>
    decodeEntities(m[1])
  );
}

function resolveLocalHref(pageFile, href) {
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) return null;
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return null;
  let target;
  if (clean.startsWith("/")) {
    target = path.join(LANDING, clean.slice(1));
  } else {
    target = path.resolve(path.dirname(pageFile), clean);
  }
  if (clean.endsWith("/") || href.endsWith("/")) {
    target = path.join(target, "index.html");
  }
  return target;
}

function esc(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

test("generated guides output on disk is up to date with the content module", async () => {
  const { buildGuideOutputs } = await import("../scripts/build-guides.mjs");
  const outputs = await buildGuideOutputs();
  assert.equal(outputs.size, 10);
  for (const [file, expected] of outputs) {
    assert.equal(
      read(file),
      expected,
      `stale generated file: ${path.relative(ROOT, file)}`
    );
  }
});

test("guides hub and all guide pages exist", () => {
  assert.ok(fs.existsSync(hubPagePath()), "missing guides hub");
  for (const guide of ALL_GUIDES) {
    assert.ok(
      fs.existsSync(guidePagePath(guide.slug)),
      `missing guide page for ${guide.slug}`
    );
  }
});

test("every guide page has unique title, description, H1, canonical and required metadata", () => {
  const titles = new Set();
  const descriptions = new Set();
  const h1s = new Set();
  const canonicals = new Set();

  const pages = [
    { file: hubPagePath(), canonical: "https://simplifylet.co.uk/guides/" },
    ...ALL_GUIDES.map((guide) => ({
      file: guidePagePath(guide.slug),
      canonical: `https://simplifylet.co.uk/guides/${guide.slug}/`
    }))
  ];

  for (const { file, canonical } of pages) {
    const html = read(file);
    const label = path.relative(ROOT, file);
    const title = extractTitle(html);
    const description = extractMeta(html, "description");
    const h1sOnPage = extractH1s(html);

    assert.ok(title && title.length > 15, `${label}: title missing`);
    assert.ok(
      description && description.length > 50,
      `${label}: description missing`
    );
    assert.equal(h1sOnPage.length, 1, `${label}: expected exactly one H1`);
    assert.equal(extractCanonical(html), canonical, `${label}: canonical mismatch`);
    assert.ok(html.includes(LAST_CHECKED), `${label}: missing last-checked metadata`);
    assert.ok(html.includes(DISCLAIMER), `${label}: missing plain-English disclaimer`);

    titles.add(title);
    descriptions.add(description);
    h1s.add(h1sOnPage[0]);
    canonicals.add(canonical);
  }

  assert.equal(titles.size, pages.length, "titles must be unique");
  assert.equal(descriptions.size, pages.length, "descriptions must be unique");
  assert.equal(h1s.size, pages.length, "H1s must be unique");
  assert.equal(canonicals.size, pages.length, "canonicals must be unique");
});

test("each compliance guide has its required title, statutory timeframe, 3 FAQs and internal CTAs", () => {
  for (const guide of EXPECTED_GUIDES) {
    const html = read(guidePagePath(guide.slug));

    assert.equal(extractH1s(html)[0], guide.title, `${guide.slug}: H1 mismatch`);
    assert.ok(html.includes("At a glance"), `${guide.slug}: missing at-a-glance box`);
    assert.ok(
      html.includes(guide.timeframe),
      `${guide.slug}: missing statutory timeframe ${guide.timeframe}`
    );
    assert.ok(
      html.includes("href=\"../../landlord-database/\""),
      `${guide.slug}: missing landlord database link`
    );
    assert.ok(
      html.includes("href=\"../../landlord-database/east-of-england/\""),
      `${guide.slug}: missing East of England link`
    );
    assert.ok(
      html.includes("href=\"../../landlord-database/east-midlands/\""),
      `${guide.slug}: missing East Midlands link`
    );
    assert.ok(
      html.includes("15 January 2027") && html.includes("15 February 2027"),
      `${guide.slug}: missing upcoming regional dates`
    );
    assert.ok(
      html.includes("href=\"../../form-4a-calculator/\""),
      `${guide.slug}: missing Form 4A calculator link`
    );
    assert.ok(
      html.includes("href=\"../../mtd-check.html\""),
      `${guide.slug}: missing MTD check link`
    );
    for (const other of EXPECTED_GUIDES) {
      if (other.slug === guide.slug) continue;
      assert.ok(
        html.includes(`href="../${other.slug}/"`) ||
          html.includes(`href="../../guides/${other.slug}/"`),
        `${guide.slug}: missing link to ${other.slug}`
      );
    }
    assert.ok(
      html.includes("href=\"../../index.html#signup\""),
      `${guide.slug}: missing bottom CTA signup link`
    );
  }
});

test("guide pages carry Article, FAQPage and BreadcrumbList JSON-LD", () => {
  for (const guide of ALL_GUIDES) {
    const html = read(guidePagePath(guide.slug));
    const canonical = `https://simplifylet.co.uk/guides/${guide.slug}/`;
    const docs = extractJsonLd(html);
    assert.ok(docs.length >= 1, `${guide.slug}: no JSON-LD found`);
    assert.equal(docs[0]["@context"], "https://schema.org");

    const article = findGraphNode(html, "Article");
    assert.ok(article, `${guide.slug}: Article missing`);
    assert.equal(article.headline, guide.title);
    assert.equal(article.mainEntityOfPage["@id"], canonical);

    const faq = findGraphNode(html, "FAQPage");
    assert.ok(faq, `${guide.slug}: FAQPage missing`);
    assert.ok(faq.mainEntity.length >= 3, `${guide.slug}: expected at least 3 FAQs`);
    for (const q of faq.mainEntity) {
      assert.equal(q["@type"], "Question");
      assert.ok(q.name && q.name.length > 5);
      assert.equal(q.acceptedAnswer["@type"], "Answer");
      assert.ok(q.acceptedAnswer.text && q.acceptedAnswer.text.length > 20);
      assert.ok(
        html.includes(esc(q.name)),
        `${guide.slug}: FAQ question not visible on page`
      );
      assert.ok(
        html.includes(esc(q.acceptedAnswer.text)),
        `${guide.slug}: FAQ answer not visible on page`
      );
    }

    const crumbs = findGraphNode(html, "BreadcrumbList");
    assert.ok(crumbs, `${guide.slug}: BreadcrumbList missing`);
    assert.equal(crumbs.itemListElement.length, 3);
    assert.equal(crumbs.itemListElement[0].item, "https://simplifylet.co.uk/");
    assert.equal(crumbs.itemListElement[1].item, "https://simplifylet.co.uk/guides/");
    assert.equal(crumbs.itemListElement[2].item, canonical);
  }
});

test("hub targets landlord obligations and requirements with the updated title, H1 and checklist link", () => {
  const html = read(hubPagePath());
  assert.equal(
    extractTitle(html),
    "Landlord Obligations & Requirements in England: Plain-English Guides | SimplifyLet"
  );
  assert.equal(
    extractH1s(html)[0],
    "Landlord Obligations & Legal Requirements in England"
  );
  assert.ok(html.includes("landlord responsibilities checklist"));
  assert.ok(html.includes('href="../index.html#signup"'));
});

test("hub lists all guides with category, reading time, last checked and tool links", () => {
  const html = read(hubPagePath());
  const crumbs = findGraphNode(html, "BreadcrumbList");
  assert.ok(crumbs, "hub BreadcrumbList missing");
  assert.equal(
    findGraphNode(html, "CollectionPage")["@type"],
    "CollectionPage",
    "hub CollectionPage missing"
  );

  for (const guide of ALL_GUIDES) {
    assert.ok(html.includes(`href="${guide.slug}/"`), `hub missing link to ${guide.slug}`);
    assert.ok(html.includes(esc(guide.title)), `hub missing title for ${guide.slug}`);
  }
  assert.ok(html.includes("href=\"../landlord-database/\""));
  assert.ok(html.includes("href=\"../form-4a-calculator/\""));
  assert.ok(html.includes("href=\"../mtd-check.html\""));
  assert.ok(html.includes("href=\"../landlord-tax-estimator.html\""));
  assert.ok(/min read/.test(html), "hub missing reading times");
});

test("all local links on guides pages resolve to existing files", () => {
  const pages = [
    hubPagePath(),
    ...ALL_GUIDES.map((guide) => guidePagePath(guide.slug))
  ];
  for (const page of pages) {
    const html = read(page);
    const missing = [];
    for (const href of getAllHrefs(html)) {
      const resolved = resolveLocalHref(page, href);
      if (!resolved) continue;
      if (!fs.existsSync(resolved)) {
        missing.push(`${href} -> ${path.relative(ROOT, resolved)}`);
      }
    }
    assert.deepEqual(
      missing,
      [],
      `${path.relative(ROOT, page)} has broken internal links`
    );
  }
});

test("sitemap includes the guides hub, all 5 guide URLs and the tax estimator", () => {
  const sitemap = read(path.join(LANDING, "sitemap.xml"));
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes("https://simplifylet.co.uk/guides/"));
  for (const guide of ALL_GUIDES) {
    assert.ok(
      locs.includes(`https://simplifylet.co.uk/guides/${guide.slug}/`),
      `sitemap missing ${guide.slug}`
    );
  }
  assert.ok(
    locs.includes("https://simplifylet.co.uk/landlord-tax-estimator.html"),
    "sitemap missing landlord tax estimator"
  );
  assert.equal(new Set(locs).size, locs.length, "sitemap has duplicate URLs");
});

test("sitemap has only loc/lastmod and every indexable page declares a non-www canonical", () => {
  const sitemap = read(path.join(LANDING, "sitemap.xml"));
  assert.ok(!sitemap.includes("<changefreq>"), "sitemap should not include changefreq");
  assert.ok(!sitemap.includes("<priority>"), "sitemap should not include priority");
  const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  assert.ok(urls.length >= 20, "expected all sitemap URLs");
  for (const url of urls) {
    assert.match(url, /<loc>https:\/\/simplifylet\.co\.uk\/[^<]*<\/loc>/);
    assert.match(url, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  }
  assert.ok(
    urls.some((url) => url.includes("<lastmod>2027-01-02</lastmod>")),
    "static pages should carry an updated lastmod"
  );

  // Indexable pages must declare a matching non-www canonical tag.
  const home = read(path.join(LANDING, "index.html"));
  assert.ok(
    home.includes('<link rel="canonical" href="https://simplifylet.co.uk/">'),
    "homepage missing canonical tag"
  );
  const privacy = read(path.join(LANDING, "privacy_policy.html"));
  assert.ok(
    privacy.includes(
      '<link rel="canonical" href="https://simplifylet.co.uk/privacy_policy.html">'
    ),
    "privacy policy missing canonical tag"
  );
});

test("site header, footer and homepage feature the guides", () => {
  const home = read(path.join(LANDING, "index.html"));
  assert.ok(home.includes('href="guides/"'), "homepage missing guides hub link");
  assert.ok(home.includes("Latest Landlord Guides"), "homepage missing guides block");
  for (const guide of ALL_GUIDES) {
    assert.ok(
      home.includes(`href="guides/${guide.slug}/"`),
      `homepage missing link to ${guide.slug}`
    );
  }
  assert.ok(
    home.includes('href="landlord-tax-estimator.html"'),
    "homepage missing link to the landlord tax estimator"
  );

  for (const file of [
    "index.html",
    "mtd-check.html",
    "privacy_policy.html",
    "thank_you.html"
  ]) {
    const html = read(path.join(LANDING, file));
    assert.ok(
      html.includes('<a class="nav-link nav-dropdown__toggle" href="guides/" aria-haspopup="true">Guides'),
      `${file}: missing top menu Guides dropdown`
    );
    assert.ok(
      html.includes('<a href="guides/">Guides</a>'),
      `${file}: missing footer Guides link`
    );
  }

  const form4a = read(path.join(LANDING, "form-4a-calculator", "index.html"));
  assert.ok(form4a.includes('href="../guides/"'), "Form 4A page missing Guides link");

  const ldbHub = read(path.join(LANDING, "landlord-database", "index.html"));
  assert.ok(ldbHub.includes('href="../guides/"'), "landlord database hub missing Guides link");
  const ldbRegion = read(
    path.join(LANDING, "landlord-database", "east-of-england", "index.html")
  );
  assert.ok(
    ldbRegion.includes('href="../../guides/"'),
    "landlord database region page missing Guides link"
  );
});

test("April 2027 landlord tax guide has the required metadata, tables, figures and links", () => {
  const html = read(guidePagePath(TAX_GUIDE.slug));
  assert.equal(extractTitle(html), TAX_GUIDE.seoTitle);
  assert.equal(extractMeta(html, "description"), TAX_GUIDE.description);
  assert.equal(extractH1s(html)[0], TAX_GUIDE.title);
  assert.ok(html.includes("Tax &amp; Accounting"), "missing category");
  assert.ok(html.includes("8 min read"), "missing reading time");
  assert.ok(html.includes("Last checked against GOV.UK: January 2027"));

  // Rate table and worked example content.
  for (const text of [
    "24%", "44%", "45%", "49%", "£12,570", "£37,700", "£50,270", "£125,140",
    "£15,000", "£6,000 (40%)", "£6,600 (44%)", "−£1,200 (20%)", "−£1,440 (24%)",
    "£4,800", "£5,160", "£4,200", "£3,840", "£360 more tax per year",
    "£30,000", "Section 24", "Making Tax Digital"
  ]) {
    assert.ok(html.includes(text), `tax guide missing content: ${text}`);
  }
  assert.ok(html.includes('<table class="guide-table">'), "missing guide table");
  assert.ok(html.includes("What are the new property tax rates from April 2027?"));
  assert.ok(html.includes("Worked example: Higher-rate landlord with a mortgage"));
  assert.ok(html.includes("Practical steps to prepare before April 2027"));
  assert.ok(html.includes("Official GOV.UK sources &amp; further reading"));

  // Internal links and calculator teaser.
  assert.ok(html.includes('href="../../landlord-tax-estimator.html"'));
  assert.ok(html.includes("Open the tax calculator"));
  assert.ok(html.includes("How the Budget landlord tax hikes change rental profit from April 2027"));
  assert.ok(html.includes("UK landlord tax calculator"));
  const hikesSection = html.match(
    /<h2 id="budget-tax-hikes-title">How the Budget landlord tax hikes change rental profit from April 2027<\/h2>\s*<p>([\s\S]*?)<\/p>/
  );
  assert.ok(hikesSection, "Budget tax hikes question should be followed immediately by an answer");
  const hikesWords = decodeEntities(hikesSection[1].replace(/<[^>]+>/g, ""))
    .trim()
    .split(/\s+/);
  assert.ok(
    hikesWords.length >= 40 && hikesWords.length <= 60,
    `Budget tax hikes direct answer should be 40-60 words but was ${hikesWords.length}`
  );
  assert.ok(
    hikesSection[1].includes('href="../../landlord-tax-estimator.html"'),
    "Budget tax hikes answer should link to the UK landlord tax calculator"
  );
  assert.ok(html.includes('class="guide-hero guide-hero--with-tool"'));
  assert.ok(
    html.indexOf('id="guide-tool-teaser-title"') < html.indexOf('id="glance-title"'),
    "tax estimator section should appear in the hero above the at-a-glance box"
  );
  assert.ok(
    html.indexOf('id="guide-tool-teaser-title"') < html.indexOf('id="new-property-tax-rates-title"'),
    "tax estimator section should appear before the guide sections"
  );
  assert.ok(html.includes('href="../../mtd-check.html"'));
  assert.ok(html.includes('href="../../form-4a-calculator/"'));
  assert.ok(html.includes("https://www.gov.uk/income-tax-rates"));
  assert.ok(html.includes("https://www.gov.uk/renting-out-a-property"));
});

test("Costs of being a landlord guide has the required metadata, tables, figures, FAQs and links", () => {
  const html = read(guidePagePath(COSTS_GUIDE.slug));
  assert.equal(extractTitle(html), COSTS_GUIDE.seoTitle);
  assert.equal(extractMeta(html, "description"), COSTS_GUIDE.description);
  assert.equal(extractH1s(html)[0], COSTS_GUIDE.title);
  assert.ok(html.includes("Property Management &amp; Tax"), "missing category");
  assert.ok(html.includes("9 min read"), "missing reading time");
  assert.ok(html.includes("Last checked against GOV.UK: January 2027"));
  assert.ok(
    html.includes("Is being a landlord worth it in England in 2026 and 2027?"),
    "missing worth-it question section"
  );
  for (const text of [
    "£350 to £650",
    "£65 (no VAT)",
    "£16,200",
    "£14,000",
    "£10,640 / £7,840",
    "£5,700 / £2,900",
    "Section 24 credit",
    "Tenant Fees Act 2019",
    "24% basic rate",
    "44% higher rate",
    "Four ways self-managing landlords protect their profit",
    "Official GOV.UK sources &amp; useful tools"
  ]) {
    assert.ok(html.includes(text), `costs guide missing content: ${text}`);
  }
  assert.equal(
    (html.match(/<table class="guide-table">/g) || []).length,
    2,
    "costs guide should include both compliance and worked-example tables"
  );
  assert.ok(html.includes("£400 to £750"), "missing first-time landlord FAQ cost");
  assert.ok(html.includes("higher-rate taxpayer"), "missing higher-rate FAQ");

  const faq = findGraphNode(html, "FAQPage");
  assert.ok(faq, "costs guide missing FAQPage schema");
  assert.equal(faq.mainEntity.length, 3, "costs guide should have 3 FAQs");

  for (const href of [
    'href="../../landlord-tax-estimator.html"',
    'href="../../form-4a-calculator/"',
    'href="../../index.html#signup"',
    'href="../../guides/renters-rights-act-2026-landlord-guide/"',
    'href="https://www.gov.uk/renting-out-a-property/landlord-responsibilities"',
    'href="https://www.gov.uk/renting-out-a-property/working-out-your-rental-income"'
  ]) {
    assert.ok(html.includes(href), `costs guide missing link: ${href}`);
  }
});

test("Landlord certificates checklist guide has the required metadata, table, FAQs and links", () => {
  const html = read(guidePagePath(CERTIFICATES_GUIDE.slug));
  assert.equal(extractTitle(html), CERTIFICATES_GUIDE.seoTitle);
  assert.equal(extractMeta(html, "description"), CERTIFICATES_GUIDE.description);
  assert.equal(extractH1s(html)[0], CERTIFICATES_GUIDE.title);
  assert.ok(html.includes("Safety &amp; Compliance"), "missing category");
  assert.ok(html.includes("8 min read"), "missing reading time");
  assert.ok(html.includes("Last checked against GOV.UK: January 2027"));
  assert.ok(
    html.includes("Which landlord certificates are legally required in England?"),
    "missing certificates question section"
  );
  for (const text of [
    "Gas Safety Certificate (CP12)",
    "Electrical Installation Condition Report (EICR)",
    "Energy Performance Certificate (EPC)",
    "Smoke &amp; Carbon Monoxide Alarms",
    "Legionella Risk Assessment",
    "within 28 days",
    "30 calendar days",
    "£30,000",
    "Official GOV.UK sources &amp; helpful tools"
  ]) {
    assert.ok(html.includes(text), `certificates guide missing content: ${text}`);
  }
  assert.equal(
    (html.match(/<table class="guide-table">/g) || []).length,
    1,
    "certificates guide should include the certificates comparison table"
  );

  const faq = findGraphNode(html, "FAQPage");
  assert.ok(faq, "certificates guide missing FAQPage schema");
  assert.equal(faq.mainEntity.length, 4, "certificates guide should have 4 FAQs");

  for (const href of [
    'href="../../index.html#signup"',
    'href="../../guides/renters-rights-act-2026-landlord-guide/"',
    'href="../../guides/gas-safety-certificate-landlord-database/"',
    'href="../../guides/eicr-electrical-safety-rules-landlords-england/"',
    'href="../../guides/epc-rules-exemptions-landlord-database/"',
    'href="../../guides/deposit-protection-prescribed-information-checklist/"',
    'href="https://www.gov.uk/renting-out-a-property"',
    'href="https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-rented-sector-guidance-for-landlords-tenants-and-local-authorities"',
    'href="https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords"'
  ]) {
    assert.ok(html.includes(href), `certificates guide missing link: ${href}`);
  }
});

test("How to choose a letting agent guide has the required metadata, tables, checklist, FAQs and links", () => {
  const html = read(guidePagePath(LETTING_AGENT_GUIDE.slug));
  assert.equal(extractTitle(html), LETTING_AGENT_GUIDE.seoTitle);
  assert.equal(extractMeta(html, "description"), LETTING_AGENT_GUIDE.description);
  assert.equal(extractH1s(html)[0], LETTING_AGENT_GUIDE.title);
  assert.ok(html.includes("Property Management"), "missing category");
  assert.ok(html.includes("9 min read"), "missing reading time");
  assert.ok(html.includes("Last checked against GOV.UK: January 2027"));
  for (const text of [
    "Service levels: What are you actually paying for?",
    "10-point letting agent vetting checklist (before you sign)",
    "Property Redress Scheme membership",
    "Client Money Protection (CMP)",
    "30 calendar days",
    "5 red flags to walk away from",
    "£150–£250",
    "£1,500 to £2,500+",
    "Official GOV.UK sources &amp; useful tools"
  ]) {
    assert.ok(html.includes(text), `letting agent guide missing content: ${text}`);
  }
  assert.equal(
    (html.match(/<table class="guide-table">/g) || []).length,
    1,
    "letting agent guide should include the service levels table"
  );

  const faq = findGraphNode(html, "FAQPage");
  assert.ok(faq, "letting agent guide missing FAQPage schema");
  assert.equal(faq.mainEntity.length, 3, "letting agent guide should have 3 FAQs");

  for (const href of [
    'href="../../index.html#signup"',
    'href="../../guides/costs-of-being-a-landlord-england/"',
    'href="https://www.gov.uk/renting-out-a-property/using-a-letting-agent"',
    'href="https://www.gov.uk/government/publications/lettings-agents-and-property-managers-redress-schemes"',
    'href="https://www.gov.uk/client-money-protection-scheme-property-agents"'
  ]) {
    assert.ok(html.includes(href), `letting agent guide missing link: ${href}`);
  }
});

test("Renters' Rights Act guide has the required metadata, timeline, rules, checklist and links", () => {
  const html = read(guidePagePath(RENTERS_RIGHTS_GUIDE.slug));
  const text = decodeEntities(html);
  assert.equal(extractTitle(html), RENTERS_RIGHTS_GUIDE.seoTitle);
  assert.equal(extractMeta(html, "description"), RENTERS_RIGHTS_GUIDE.description);
  assert.equal(extractH1s(html)[0], RENTERS_RIGHTS_GUIDE.title);
  assert.ok(html.includes("Tenancy Law &amp; Compliance"), "missing category");
  assert.ok(html.includes("10 min read"), "missing reading time");
  assert.ok(html.includes("Last checked against GOV.UK: January 2027"));

  for (const text_ of [
    "1 May 2026", "31 May 2026", "15 December 2026", "27 December 2025",
    "£7,000", "£65", "November 2027", "Section 21", "Section 8",
    "Form 4A", "Ground 8", "First-tier Tribunal", "28 days",
    "written statement of prescribed tenancy terms",
    "Renters' Rights Act Information Sheet 2026",
    "The 7 core rules already in force (since 1 May 2026)",
    "4-step catch-up checklist for self-managing landlords",
    "What is happening right now: The English Landlord Database",
    "Official GOV.UK & legislation sources"
  ]) {
    assert.ok(text.includes(text_), `Renters' Rights guide missing content: ${text_}`);
  }
  assert.ok(html.includes('<table class="guide-table">'), "missing timeline table");
  assert.ok(html.includes("Awaiting secondary legislation"), "missing timeline row");

  // Internal and official links.
  assert.ok(html.includes('href="../../form-4a-calculator/"'));
  assert.ok(html.includes('href="../../landlord-database/"'));
  assert.ok(html.includes('href="../../landlord-database/west-midlands/"'));
  assert.ok(html.includes("https://www.gov.uk/government/publications/the-renters-rights-act-information-sheet-2026"));
  assert.ok(html.includes("https://www.gov.uk/guidance/repossessing-your-privately-rented-property-after-1-may-2026"));
  assert.ok(html.includes("https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants"));
  assert.ok(html.includes("https://www.legislation.gov.uk/ukpga/2025/26/contents"));

  // Cross-links from the safety and deposit guides back to this pillar guide.
  for (const guide of EXPECTED_GUIDES) {
    const other = read(guidePagePath(guide.slug));
    assert.ok(
      other.includes('href="../../guides/renters-rights-act-2026-landlord-guide/"'),
      `${guide.slug}: missing link to the Renters' Rights Act guide`
    );
  }

  // Hub and homepage feature it as the first guide card.
  const hub = read(hubPagePath());
  assert.ok(
    hub.indexOf('class="guide-card" href="renters-rights-act-2026-landlord-guide/"') <
      hub.indexOf('class="guide-card" href="april-2027-landlord-tax-changes/"'),
    "Renters' Rights guide should be the first card on the guides hub"
  );
  const home = read(path.join(LANDING, "index.html"));
  assert.ok(
    home.includes('<p class="hero__subtitle">Free checklists to comply with the <a href="guides/renters-rights-act-2026-landlord-guide/">Renters’ Rights Act 2026</a>'),
    "homepage hero should link to the Renters' Rights Act guide"
  );
  assert.ok(
    home.indexOf('class="guide-card guide-card--compact" href="guides/renters-rights-act-2026-landlord-guide/"') <
      home.indexOf('class="guide-card guide-card--compact" href="guides/april-2027-landlord-tax-changes/"'),
    "Renters' Rights guide should be the first card in Latest Landlord Guides"
  );
});

test("every live page has a Guides dropdown listing all guides with working links", () => {
  function allHtmlFiles(dir) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...allHtmlFiles(full));
      else if (entry.name.endsWith(".html")) results.push(full);
    }
    return results;
  }
  const livePages = allHtmlFiles(LANDING).filter(
    (file) => path.basename(file) !== "sender-signup.html"
  );
  assert.ok(livePages.length >= 20, "expected to scan all live site pages");

  for (const file of livePages) {
    const html = read(file);
    const label = path.relative(ROOT, file);

    const toggle = html.match(
      /<a class="nav-link nav-dropdown__toggle" href="([^"]+)"(?: aria-current="page")? aria-haspopup="true">Guides<svg class="nav-dropdown__chevron"/
    );
    assert.ok(toggle, `${label}: missing Guides dropdown toggle`);
    assert.equal(
      resolveLocalHref(file, toggle[1]),
      path.join(GUIDES_DIR, "index.html"),
      `${label}: Guides dropdown toggle should link to the guides hub`
    );

    const nav = html.match(/<nav class="site-nav" aria-label="Main">([\s\S]*?)<\/nav>/);
    assert.ok(nav, `${label}: missing main navigation`);
    const dropdowns = [
      ...nav[1].matchAll(/<div class="nav-dropdown">([\s\S]*?)<\/div>/g)
    ].map((m) => m[1]);
    const guidesMenu = dropdowns.find((block) =>
      block.includes("All landlord guides")
    );
    assert.ok(guidesMenu, `${label}: missing Guides dropdown markup`);

    const resolvedTargets = new Set(
      getAllHrefs(guidesMenu)
        .map((href) => resolveLocalHref(file, href))
        .filter(Boolean)
    );

    assert.ok(
      resolvedTargets.has(path.join(GUIDES_DIR, "index.html")),
      `${label}: Guides dropdown missing link to the guides hub`
    );
    for (const guide of ALL_GUIDES) {
      assert.ok(
        resolvedTargets.has(path.join(GUIDES_DIR, guide.slug, "index.html")),
        `${label}: Guides dropdown missing working link to ${guide.slug}`
      );
    }
  }
});

test("landlord tax calculator page exists with the updated SEO metadata and schema", () => {
  const estimator = path.join(LANDING, "landlord-tax-estimator.html");
  assert.ok(fs.existsSync(estimator), "missing landlord tax calculator page");
  const html = read(estimator);
  assert.equal(
    extractTitle(html),
    "UK Landlord Tax Calculator (2026/27 & April 2027 Rental Tax) | SimplifyLet"
  );
  assert.equal(
    extractMeta(html, "description"),
    "Free UK landlord tax calculator for England, Wales and Northern Ireland. Compare 2026/27 vs April 2027 rental income tax rates (24% & 44%), Section 24 relief and net profit."
  );
  assert.equal(
    extractH1s(html)[0],
    "UK Landlord Tax Calculator (2026/27 & April 2027 Rates)"
  );
  assert.ok(html.includes("rental income tax calculator"));
  assert.ok(html.includes("buy to let tax calculator"));
  assert.ok(html.includes("Making Tax Digital"));
  assert.ok(html.includes("Section 24"));
  const app = findGraphNode(html, "WebApplication");
  assert.ok(app, "missing WebApplication schema");
  assert.equal(app.name, "UK Landlord Tax Calculator (2026/27 & April 2027 Rates)");
});

test("homepage FAQPage JSON-LD matches the five visible registration FAQs", () => {
  const home = read(path.join(LANDING, "index.html"));
  const faq = findGraphNode(home, "FAQPage");
  assert.ok(faq, "homepage FAQPage JSON-LD missing");
  assert.equal(faq.mainEntity.length, 5, "homepage FAQPage should list 5 questions");

  const visibleFaqs = [
    ...home.matchAll(
      /<details class="ldb-faq">\s*<summary>([\s\S]*?)<\/summary>\s*<div class="ldb-faq__answer">\s*<p>([\s\S]*?)<\/p>/g
    )
  ].map((m) => ({
    q: decodeEntities(m[1].trim()),
    a: decodeEntities(m[2].trim())
  }));
  assert.equal(visibleFaqs.length, 5, "homepage should show 5 visible FAQs");
  for (let i = 0; i < 5; i++) {
    assert.equal(faq.mainEntity[i].name, visibleFaqs[i].q, `FAQ ${i + 1} question mismatch`);
    assert.equal(
      faq.mainEntity[i].acceptedAnswer.text,
      visibleFaqs[i].a,
      `FAQ ${i + 1} answer mismatch`
    );
  }
});

test("EPC guide adds the expired EPC and MEES exemption registration question sections with direct answers", () => {
  const html = read(guidePagePath("epc-rules-exemptions-landlord-database"));
  assert.equal(
    extractTitle(html),
    "EPC Changes for Landlords & Expired EPC Rules (England) | SimplifyLet"
  );
  const checks = [
    ["expired-epc-title", "Can I keep letting a property if the EPC has expired?"],
    [
      "mees-exemption-registration-title",
      "How do I complete a MEES exemption registration on the EPC Exemption Register?"
    ]
  ];
  for (const [id, heading] of checks) {
    const re = new RegExp(
      `<h2 id="${id}">${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</h2>\\s*<p>([\\s\\S]*?)</p>`
    );
    const match = html.match(re);
    assert.ok(match, `missing question section followed immediately by a paragraph: ${heading}`);
    const words = decodeEntities(match[1].replace(/<[^>]+>/g, "")).trim().split(/\s+/);
    assert.ok(
      words.length >= 40 && words.length <= 60,
      `direct answer for "${heading}" should be 40-60 words but was ${words.length}`
    );
  }
  assert.ok(html.includes("PRS Exemptions Register"));
  assert.ok(html.includes("five years"));
});

test("every site page has the April 2027 tax changes header and footer menu item", () => {
  const pages = [
    { file: "index.html", href: "guides/april-2027-landlord-tax-changes/" },
    { file: "mtd-check.html", href: "guides/april-2027-landlord-tax-changes/" },
    { file: "privacy_policy.html", href: "guides/april-2027-landlord-tax-changes/" },
    { file: "thank_you.html", href: "guides/april-2027-landlord-tax-changes/" },
    { file: "landlord-tax-estimator.html", href: "guides/april-2027-landlord-tax-changes/" },
    { file: "form-4a-calculator/index.html", href: "../guides/april-2027-landlord-tax-changes/" },
    { file: "landlord-database/index.html", href: "../guides/april-2027-landlord-tax-changes/" },
    { file: "guides/index.html", href: "april-2027-landlord-tax-changes/" }
  ];
  for (const guide of ALL_GUIDES) {
    pages.push({ file: `guides/${guide.slug}/index.html`, href: "../april-2027-landlord-tax-changes/" });
  }
  const regions = fs
    .readdirSync(path.join(LANDING, "landlord-database"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  for (const slug of regions) {
    pages.push({
      file: `landlord-database/${slug}/index.html`,
      href: "../../guides/april-2027-landlord-tax-changes/"
    });
  }

  for (const { file, href } of pages) {
    const html = read(path.join(LANDING, file));
    assert.ok(
      html.includes(`<a class="nav-link" href="${href}">April 2027 tax changes</a>`),
      `${file}: missing header menu item`
    );
    assert.ok(
      html.includes(`<a href="${href}">April 2027 tax changes</a>`),
      `${file}: missing footer menu item`
    );
  }

  // Scan every live HTML page so newly added pages cannot miss the menu item.
  function allHtmlFiles(dir) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...allHtmlFiles(full));
      else if (entry.name.endsWith(".html")) results.push(full);
    }
    return results;
  }
  const livePages = allHtmlFiles(LANDING).filter(
    (file) => path.basename(file) !== "sender-signup.html"
  );
  assert.ok(livePages.length >= 20, "expected to scan all live site pages");
  for (const file of livePages) {
    const html = read(file);
    assert.match(
      html,
      /<a class="nav-link" href="[^"]*april-2027-landlord-tax-changes\/">April 2027 tax changes<\/a>/,
      `${path.relative(ROOT, file)}: missing April 2027 header menu item`
    );
    assert.match(
      html,
      /<a href="[^"]*april-2027-landlord-tax-changes\/">April 2027 tax changes<\/a>/,
      `${path.relative(ROOT, file)}: missing April 2027 footer menu item`
    );
  }
});

test("every live site page has the Renters' Rights Act header and footer menu item", () => {
  function allHtmlFiles(dir) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...allHtmlFiles(full));
      else if (entry.name.endsWith(".html")) results.push(full);
    }
    return results;
  }
  const livePages = allHtmlFiles(LANDING).filter(
    (file) => path.basename(file) !== "sender-signup.html"
  );
  assert.ok(livePages.length >= 20, "expected to scan all live site pages");
  for (const file of livePages) {
    const html = read(file);
    assert.match(
      html,
      /<a class="nav-link" href="[^"]*renters-rights-act-2026-landlord-guide\/">Renters' Rights Act<\/a>/,
      `${path.relative(ROOT, file)}: missing Renters' Rights Act header menu item`
    );
    assert.match(
      html,
      /<a href="[^"]*renters-rights-act-2026-landlord-guide\/">Renters' Rights Act<\/a>/,
      `${path.relative(ROOT, file)}: missing Renters' Rights Act footer menu item`
    );
  }
});

test("gas safety guide has the CP12 renewal reminder H2 and calendar widget", () => {
  const html = read(guidePagePath("gas-safety-certificate-landlord-database"));
  assert.ok(
    html.includes(
      '<h2 id="cp12-reminder-title">Set a free Gas Safety Certificate (CP12) renewal reminder</h2>'
    ),
    "gas guide missing CP12 renewal reminder H2"
  );
  assert.ok(html.includes('id="cert-type"'), "missing certificate type select");
  assert.ok(html.includes('id="cert-date"'), "missing last inspection date input");
  assert.ok(html.includes('id="prop-label"'), "missing property nickname input");
  assert.ok(html.includes('id="download-ics-btn"'), "missing reminder download button");
  assert.ok(html.includes('id="reminder-feedback"'), "missing reminder feedback line");
  assert.ok(html.includes("Download Calendar Reminder (.ics)"), "missing .ics button label");
  assert.ok(
    html.includes('<option value="CP12">Gas Safety (CP12 — 1 year)</option>'),
    "gas guide should offer CP12 (1 year)"
  );
  assert.ok(
    html.indexOf('<option value="CP12">') < html.indexOf('<option value="EICR">'),
    "gas safety guide must list CP12 first so it is the default"
  );
  assert.ok(
    html.includes('src="../../assets/certificate-reminder.js"'),
    "missing certificate reminder script"
  );
  const js = read(path.join(LANDING, "assets", "certificate-reminder.js"));
  assert.ok(js.includes("BEGIN:VCALENDAR"), "reminder script should build an .ics calendar");
  assert.ok(js.includes("type === \"CP12\" ? 1 : 5"), "CP12 should expire after 1 year and EICR after 5 years");
  assert.ok(js.includes("addMonths(expiry, -2)"), "reminder should be set 2 months before expiry");
  assert.ok(js.includes("text/calendar"), "reminder should download as text/calendar");
});

test("EICR guide leads with the landlord 5-year electrical test phrase, expiry H2 and reminder widget", () => {
  const html = read(guidePagePath("eicr-electrical-safety-rules-landlords-england"));
  assert.equal(
    extractTitle(html),
    "Landlord 5-Year Electrical Test (EICR) Rules in England (2026) | SimplifyLet"
  );
  assert.equal(
    extractH1s(html)[0],
    "Landlord 5-Year Electrical Test (EICR) Rules in England (2026)"
  );
  assert.ok(
    html.includes(
      '<h2 id="eicr-expires-title">What happens when your 5-year EICR expires?</h2>'
    ),
    "EICR guide missing 5-year expiry H2"
  );
  const lead = html.match(/<p class="guide-hero__lead">([\s\S]*?)<\/p>/);
  assert.ok(lead && lead[1].includes("Landlord 5-year electrical test (EICR) rules in England"), "EICR intro should lead with the phrase");
  assert.ok(html.includes("What happens when my 5-year EICR expires?"), "EICR guide missing expiry FAQ");
  assert.ok(
    html.includes('<h2 id="eicr-reminder-title">Set a free 5-year EICR renewal reminder</h2>'),
    "EICR guide missing 5-year EICR renewal reminder H2"
  );
  assert.ok(html.includes('id="download-ics-btn"'), "EICR guide missing reminder download button");
  assert.ok(
    html.indexOf('<option value="EICR">') < html.indexOf('<option value="CP12">'),
    "EICR guide should default to the 5-year EICR option"
  );
  assert.ok(
    html.includes('src="../../assets/certificate-reminder.js"'),
    "EICR guide missing certificate reminder script"
  );
});
