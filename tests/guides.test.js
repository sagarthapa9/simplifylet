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
      "EICR Rules for Landlords in England: 5-Year Checks & Landlord Database Upload",
    timeframe: "5 years"
  },
  {
    slug: "epc-rules-exemptions-landlord-database",
    title:
      "EPC Rules for Rental Properties in England: Minimum Ratings, Exemptions & Registration",
    timeframe: "10 years"
  },
  {
    slug: "deposit-protection-prescribed-information-checklist",
    title:
      "Tenancy Deposit Protection Rules: 30-Day Deadline & Prescribed Information Checklist",
    timeframe: "30 calendar days"
  }
];

const LAST_CHECKED = "Last checked against GOV.UK: December 2026";
const DISCLAIMER =
  "Independent guide for landlords in England, not part of GOV.UK. Not legal advice.";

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
  assert.equal(outputs.size, 5);
  for (const [file, expected] of outputs) {
    assert.equal(
      read(file),
      expected,
      `stale generated file: ${path.relative(ROOT, file)}`
    );
  }
});

test("guides hub and all 4 guide pages exist", () => {
  assert.ok(fs.existsSync(hubPagePath()), "missing guides hub");
  for (const guide of EXPECTED_GUIDES) {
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
    ...EXPECTED_GUIDES.map((guide) => ({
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

test("each guide has its required title, statutory timeframe, 3 FAQs and internal CTAs", () => {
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
  for (const guide of EXPECTED_GUIDES) {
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
    assert.equal(faq.mainEntity.length, 3, `${guide.slug}: expected exactly 3 FAQs`);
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

test("hub lists all guides with category, reading time, last checked and tool links", () => {
  const html = read(hubPagePath());
  const crumbs = findGraphNode(html, "BreadcrumbList");
  assert.ok(crumbs, "hub BreadcrumbList missing");
  assert.equal(
    findGraphNode(html, "CollectionPage")["@type"],
    "CollectionPage",
    "hub CollectionPage missing"
  );

  for (const guide of EXPECTED_GUIDES) {
    assert.ok(html.includes(`href="${guide.slug}/"`), `hub missing link to ${guide.slug}`);
    assert.ok(html.includes(esc(guide.title)), `hub missing title for ${guide.slug}`);
  }
  assert.ok(html.includes("href=\"../landlord-database/\""));
  assert.ok(html.includes("href=\"../form-4a-calculator/\""));
  assert.ok(html.includes("href=\"../mtd-check.html\""));
  assert.ok(/min read/.test(html), "hub missing reading times");
});

test("all local links on guides pages resolve to existing files", () => {
  const pages = [
    hubPagePath(),
    ...EXPECTED_GUIDES.map((guide) => guidePagePath(guide.slug))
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

test("sitemap includes the guides hub and all 4 guide URLs", () => {
  const sitemap = read(path.join(LANDING, "sitemap.xml"));
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes("https://simplifylet.co.uk/guides/"));
  for (const guide of EXPECTED_GUIDES) {
    assert.ok(
      locs.includes(`https://simplifylet.co.uk/guides/${guide.slug}/`),
      `sitemap missing ${guide.slug}`
    );
  }
  assert.equal(new Set(locs).size, locs.length, "sitemap has duplicate URLs");
});

test("site header, footer and homepage feature the guides", () => {
  const home = read(path.join(LANDING, "index.html"));
  assert.ok(home.includes('href="guides/"'), "homepage missing guides hub link");
  assert.ok(home.includes("Latest Landlord Guides"), "homepage missing guides block");
  for (const guide of EXPECTED_GUIDES) {
    assert.ok(
      home.includes(`href="guides/${guide.slug}/"`),
      `homepage missing link to ${guide.slug}`
    );
  }

  for (const file of [
    "index.html",
    "mtd-check.html",
    "privacy_policy.html",
    "thank_you.html"
  ]) {
    const html = read(path.join(LANDING, file));
    assert.ok(
      html.includes('<a class="nav-link" href="guides/">Guides</a>'),
      `${file}: missing top menu Guides item`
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
