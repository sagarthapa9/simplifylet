"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const LANDING = path.join(ROOT, "landing");
const LDB_DIR = path.join(LANDING, "landlord-database");

const EXPECTED_REGIONS = [
  ["west-midlands", "West Midlands", "15 December 2026", "14 March 2027"],
  ["east-of-england", "East of England", "15 January 2027", "14 April 2027"],
  ["east-midlands", "East Midlands", "15 February 2027", "14 May 2027"],
  ["south-east", "South East", "15 March 2027", "14 June 2027"],
  ["yorkshire-and-humber", "Yorkshire and the Humber", "15 April 2027", "14 July 2027"],
  ["north-west", "North West", "15 May 2027", "14 August 2027"],
  ["north-east", "North East", "15 June 2027", "14 September 2027"],
  ["london", "London", "15 July 2027", "14 October 2027"],
  ["south-west", "South West", "15 August 2027", "14 November 2027"]
];

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function pagePath(slug) {
  return slug === "hub"
    ? path.join(LDB_DIR, "index.html")
    : path.join(LDB_DIR, slug, "index.html");
}

const ALL_SLUGS = ["hub", ...EXPECTED_REGIONS.map((r) => r[0])];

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

test("generated output on disk is up to date with the data module", async () => {
  const { buildOutputs } = await import(
    "../scripts/build-landlord-database.mjs"
  );
  const outputs = await buildOutputs();
  assert.equal(outputs.size, 12);
  for (const [file, expected] of outputs) {
    const actual = read(file);
    assert.equal(actual, expected, `stale generated file: ${path.relative(ROOT, file)}`);
  }
});

test("all 10 landlord database pages exist", () => {
  for (const slug of ALL_SLUGS) {
    assert.ok(fs.existsSync(pagePath(slug)), `missing page for ${slug}`);
  }
});

test("titles, descriptions, H1s and canonicals are unique and expected", () => {
  const titles = new Set();
  const descriptions = new Set();
  const h1s = new Set();
  const canonicals = new Set();

  for (const slug of ALL_SLUGS) {
    const html = read(pagePath(slug));
    const title = extractTitle(html);
    const description = extractMeta(html, "description");
    const h1sOnPage = extractH1s(html);
    const canonical = extractCanonical(html);

    assert.ok(title && title.length > 15, `${slug}: title missing`);
    assert.ok(description && description.length > 50, `${slug}: description missing`);
    assert.equal(h1sOnPage.length, 1, `${slug}: expected exactly one H1`);
    assert.equal(
      canonical,
      slug === "hub"
        ? "https://simplifylet.co.uk/landlord-database/"
        : `https://simplifylet.co.uk/landlord-database/${slug}/`,
      `${slug}: canonical mismatch`
    );

    titles.add(title);
    descriptions.add(description);
    h1s.add(h1sOnPage[0]);
    canonicals.add(canonical);
  }

  assert.equal(titles.size, ALL_SLUGS.length, "titles must be unique");
  assert.equal(descriptions.size, ALL_SLUGS.length, "descriptions must be unique");
  assert.equal(h1s.size, ALL_SLUGS.length, "H1s must be unique");
  assert.equal(canonicals.size, ALL_SLUGS.length, "canonicals must be unique");
});

test("each region page has exact dates, fees, rules and required sections", () => {
  for (const [slug, name, openDate, deadlineDate] of EXPECTED_REGIONS) {
    const html = read(pagePath(slug));
    assert.ok(html.includes(openDate), `${slug}: missing open date ${openDate}`);
    assert.ok(html.includes(deadlineDate), `${slug}: missing deadline ${deadlineDate}`);
    assert.ok(html.includes(name), `${slug}: missing region name`);
    assert.ok(html.includes("£65 per property per year"), `${slug}: missing fee`);
    assert.ok(html.includes("28 days"), `${slug}: missing 28-day rule`);
    assert.ok(html.includes("£7,000"), `${slug}: missing £7,000 penalty`);
    assert.ok(html.includes("£40,000"), `${slug}: missing £40,000 penalty`);
    assert.ok(html.includes("Occupied properties"), `${slug}: missing occupied eligibility`);
    assert.ok(html.includes("Empty properties"), `${slug}: missing empty eligibility`);
    assert.ok(html.includes("Gas Safety"), `${slug}: missing Gas Safety checklist`);
    assert.ok(html.includes("EICR"), `${slug}: missing EICR checklist`);
    assert.ok(html.includes("EPC"), `${slug}: missing EPC checklist`);
    assert.ok(html.includes("HMO"), `${slug}: missing local licence mention`);
    assert.ok(
      html.includes('href="../../index.html#signup"'),
      `${slug}: missing CTA signup link`
    );
    assert.ok(
      html.includes(`Landlord database registration in the ${name}`),
      `${slug}: missing region H1 wording`
    );
    assert.ok(html.includes("GOV.UK"), `${slug}: missing GOV.UK source link`);
    assert.ok(
      html.includes(`https://www.gov.uk/register-your-rental-property`),
      `${slug}: missing GOV.UK service URL`
    );
  }
});

test("every page links to all 9 regional pages and the current page is marked", () => {
  for (const slug of ALL_SLUGS) {
    const html = read(pagePath(slug));
    for (const [regionSlug, name] of EXPECTED_REGIONS) {
      const href = slug === "hub" ? `${regionSlug}/` : `../${regionSlug}/`;
      assert.ok(
        html.includes(`href="${href}"`),
        `${slug}: missing link to ${regionSlug}`
      );
      assert.ok(html.includes(name), `${slug}: missing region name ${name}`);
    }
    if (slug !== "hub") {
      assert.ok(
        html.includes(
          `class="ldb-region-card ldb-region-card--current" href="../${slug}/" aria-current="page"`
        ),
        `${slug}: current region card not marked`
      );
    }
  }
});

test("all local links on generated pages resolve to existing files", () => {
  const pages = [
    ...ALL_SLUGS.map((slug) => pagePath(slug)),
    path.join(LANDING, "index.html"),
    path.join(LANDING, "mtd-check.html"),
    path.join(LANDING, "privacy_policy.html"),
    path.join(LANDING, "thank_you.html")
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

test("JSON-LD contains valid FAQPage and BreadcrumbList on every page", () => {
  for (const slug of ALL_SLUGS) {
    const html = read(pagePath(slug));
    const docs = extractJsonLd(html);
    assert.ok(docs.length >= 1, `${slug}: no JSON-LD found`);
    assert.equal(docs[0]["@context"], "https://schema.org", `${slug}: bad @context`);

    const faq = findGraphNode(html, "FAQPage");
    assert.ok(faq, `${slug}: FAQPage missing`);
    assert.ok(
      Array.isArray(faq.mainEntity) && faq.mainEntity.length >= 4,
      `${slug}: FAQPage needs at least 4 questions`
    );
    for (const q of faq.mainEntity) {
      assert.equal(q["@type"], "Question", `${slug}: bad FAQ entity`);
      assert.ok(q.name && q.name.length > 5, `${slug}: empty FAQ question`);
      assert.equal(q.acceptedAnswer["@type"], "Answer", `${slug}: bad answer type`);
      assert.ok(
        q.acceptedAnswer.text && q.acceptedAnswer.text.length > 20,
        `${slug}: empty FAQ answer`
      );
      // Every FAQ question and answer must also be visible in the page HTML.
      assert.ok(
        html.includes(q.name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")),
        `${slug}: FAQ question not visible on page`
      );
    }

    const crumbs = findGraphNode(html, "BreadcrumbList");
    assert.ok(crumbs, `${slug}: BreadcrumbList missing`);
    assert.ok(Array.isArray(crumbs.itemListElement));
    assert.ok(crumbs.itemListElement.length >= 2, `${slug}: too few breadcrumb items`);
    crumbs.itemListElement.forEach((item, index) => {
      assert.equal(item["@type"], "ListItem");
      assert.equal(item.position, index + 1);
      assert.ok(item.name && item.item.startsWith("https://simplifylet.co.uk/"));
    });
    const last = crumbs.itemListElement[crumbs.itemListElement.length - 1];
    assert.equal(
      last.item,
      slug === "hub"
        ? "https://simplifylet.co.uk/landlord-database/"
        : `https://simplifylet.co.uk/landlord-database/${slug}/`,
      `${slug}: breadcrumb does not end on canonical URL`
    );
  }
});

test("regional content is unique (councils, cities, licensing, FAQs, intros)", async () => {
  const { REGIONS } = await import("../src/landlord-database/regions.mjs");
  assert.equal(REGIONS.length, 9);

  const seen = {
    councils: new Set(),
    cities: new Set(),
    licensing: new Set(),
    faqs: new Set(),
    intros: new Set()
  };

  for (const region of REGIONS) {
    assert.ok(region.councils.length >= 1, `${region.slug}: no councils`);
    assert.ok(region.councils.reduce((n, g) => n + g.councils.length, 0) >= 10, `${region.slug}: too few councils`);
    assert.ok(region.cities.length >= 5, `${region.slug}: too few cities`);
    assert.ok(
      region.licensing.length >= 1 && region.licensing.length <= 2,
      `${region.slug}: expected 1-2 licensing callouts`
    );
    assert.ok(
      region.faqs.length >= 3 && region.faqs.length <= 4,
      `${region.slug}: expected 3-4 FAQs`
    );

    const councilsKey = JSON.stringify(region.councils);
    const citiesKey = JSON.stringify(region.cities);
    const licensingKey = JSON.stringify(region.licensing);
    const faqsKey = JSON.stringify(region.faqs);
    const introKey = region.intro;

    assert.ok(!seen.councils.has(councilsKey), `${region.slug}: duplicate council list`);
    assert.ok(!seen.cities.has(citiesKey), `${region.slug}: duplicate city list`);
    assert.ok(!seen.licensing.has(licensingKey), `${region.slug}: duplicate licensing`);
    assert.ok(!seen.faqs.has(faqsKey), `${region.slug}: duplicate FAQ set`);
    assert.ok(!seen.intros.has(introKey), `${region.slug}: duplicate intro`);

    seen.councils.add(councilsKey);
    seen.cities.add(citiesKey);
    seen.licensing.add(licensingKey);
    seen.faqs.add(faqsKey);
    seen.intros.add(introKey);

    // Region-specific mentions in the intro.
    assert.ok(region.intro.includes(region.openDate), `${region.slug}: intro missing open date`);
    assert.ok(region.intro.includes(region.deadlineDate), `${region.slug}: intro missing deadline`);
    // FAQs should mention the region or one of its councils/cities somewhere.
    const faqText = region.faqs.map((f) => f.q + " " + f.a).join(" ");
    const hasLocalMention =
      faqText.includes(region.name) ||
      region.cities.some((city) => faqText.includes(city));
    assert.ok(hasLocalMention, `${region.slug}: FAQs lack region-specific content`);
  }
});

test("region rollout dates match the required GOV.UK windows", async () => {
  const { REGIONS } = await import("../src/landlord-database/regions.mjs");
  assert.deepEqual(
    REGIONS.map((r) => [r.slug, r.name, r.openDate, r.deadlineDate]),
    EXPECTED_REGIONS
  );
});

test("sitemap.xml contains all 10 new URLs and robots.txt allows crawling", () => {
  const sitemap = read(path.join(LANDING, "sitemap.xml"));
  assert.ok(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert.ok(sitemap.trimEnd().endsWith("</urlset>"));

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes("https://simplifylet.co.uk/landlord-database/"));
  for (const [slug] of EXPECTED_REGIONS) {
    assert.ok(
      locs.includes(`https://simplifylet.co.uk/landlord-database/${slug}/`),
      `sitemap missing ${slug}`
    );
  }
  assert.equal(
    new Set(locs).size,
    locs.length,
    "sitemap must not contain duplicate URLs"
  );
  assert.ok(!locs.some((loc) => loc.includes("thank_you")), "noindex thank_you must not be in sitemap");

  const robots = read(path.join(LANDING, "robots.txt"));
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/simplifylet\.co\.uk\/sitemap\.xml/);
});

test("homepage and site headers link to the landlord database hub and upcoming regions", () => {
  const home = read(path.join(LANDING, "index.html"));
  assert.ok(home.includes('href="landlord-database/"'), "homepage missing hub link");
  assert.ok(
    home.includes('href="landlord-database/east-of-england/"'),
    "homepage missing East of England link"
  );
  assert.ok(
    home.includes('href="landlord-database/east-midlands/"'),
    "homepage missing East Midlands link"
  );

  for (const file of [
    "index.html",
    "mtd-check.html",
    "privacy_policy.html",
    "thank_you.html"
  ]) {
    const html = read(path.join(LANDING, file));
    assert.ok(
      html.includes('<a class="nav-link nav-dropdown__toggle" href="landlord-database/" aria-haspopup="true">Landlord database'),
      `${file}: missing top menu dropdown`
    );
    assert.ok(
      html.includes('<a href="landlord-database/">Landlord database</a>'),
      `${file}: missing footer link`
    );
  }
});

test("every live page has a Landlord database dropdown listing the hub and all regions", () => {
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
      /<a class="nav-link nav-dropdown__toggle" href="([^"]+)"(?: aria-current="page")? aria-haspopup="true">Landlord database<svg class="nav-dropdown__chevron"/
    );
    assert.ok(toggle, `${label}: missing Landlord database dropdown toggle`);
    assert.equal(
      resolveLocalHref(file, toggle[1]),
      path.join(LDB_DIR, "index.html"),
      `${label}: Landlord database dropdown toggle should link to the hub`
    );

    const nav = html.match(/<nav class="site-nav" aria-label="Main">([\s\S]*?)<\/nav>/);
    assert.ok(nav, `${label}: missing main navigation`);
    const dropdowns = [
      ...nav[1].matchAll(/<div class="nav-dropdown">([\s\S]*?)<\/div>/g)
    ].map((m) => m[1]);
    const regionsMenu = dropdowns.find((block) =>
      block.includes("All regions and dates")
    );
    assert.ok(regionsMenu, `${label}: missing Landlord database dropdown markup`);

    const resolvedTargets = new Set(
      getAllHrefs(regionsMenu)
        .map((href) => resolveLocalHref(file, href))
        .filter(Boolean)
    );

    assert.ok(
      resolvedTargets.has(path.join(LDB_DIR, "index.html")),
      `${label}: Landlord database dropdown missing link to the hub`
    );
    for (const [slug] of EXPECTED_REGIONS) {
      assert.ok(
        resolvedTargets.has(path.join(LDB_DIR, slug, "index.html")),
        `${label}: Landlord database dropdown missing working link to ${slug}`
      );
    }
  }
});

test("every region page has a council licensing table listing every council and London borough", async () => {
  const { REGIONS, countCouncils } = await import(
    "../src/landlord-database/regions.mjs"
  );
  for (const region of REGIONS) {
    const html = read(pagePath(region.slug));
    assert.ok(
      html.includes('id="council-licensing-table"'),
      `${region.slug}: missing council licensing table heading`
    );
    assert.ok(html.includes("Selective licensing (council scheme)"), `${region.slug}: missing selective column`);
    assert.ok(html.includes("Additional HMO licensing (council scheme)"), `${region.slug}: missing additional HMO column`);
    assert.ok(html.includes("National landlord database"), `${region.slug}: missing national database column`);
    assert.ok(html.includes("Check current designation"), `${region.slug}: missing check-current note`);
    const tableStart = html.indexOf('<table class="guide-table ldb-table">');
    const tableEnd = html.indexOf("</table>", tableStart);
    assert.ok(tableStart !== -1 && tableEnd > tableStart, `${region.slug}: missing licensing table markup`);
    const table = html.slice(tableStart, tableEnd);
    const rows = (table.match(/<th scope="row">/g) || []).length;
    assert.equal(rows, countCouncils(region), `${region.slug}: licensing table should have one row per council`);
    const decoded = decodeEntities(table);
    for (const group of region.councils) {
      for (const council of group.councils) {
        assert.ok(decoded.includes(council), `${region.slug}: licensing table missing ${council}`);
      }
    }
    assert.ok(
      table.includes("£65 per property per year"),
      `${region.slug}: table should tie each council back to the £65 national database`
    );
  }
  const london = read(pagePath("london"));
  const londonTable = london.slice(
    london.indexOf('<table class="guide-table ldb-table">'),
    london.indexOf("</table>", london.indexOf('<table class="guide-table ldb-table">'))
  );
  assert.equal(
    (londonTable.match(/<th scope="row">/g) || []).length,
    33,
    "London table should list all 32 boroughs plus the City of London"
  );
});

test("landlord database hub puts East of England (15 January 2027) front and centre", () => {
  const hub = read(pagePath("hub"));
  assert.ok(hub.includes('class="ldb-next-up"'), "hub missing next-region banner");
  assert.ok(
    hub.includes("East of England landlord registration opens 15 January 2027"),
    "hub missing East of England headline"
  );
  assert.ok(hub.includes("14 April 2027"), "hub next-region banner missing East of England deadline");
  assert.ok(
    hub.includes('class="ldb-rollout-card ldb-rollout-card--next" href="east-of-england/"'),
    "hub should highlight the East of England rollout card"
  );
});
