"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const LANDING = path.join(ROOT, "landing");
const PAGE = path.join(LANDING, "form-4a-calculator", "index.html");

const {
  parseDate,
  toIsoDate,
  addDays,
  diffDays,
  addMonthsClamped,
  isWorkingDay,
  addWorkingDays,
  getDeemedServiceDate,
  getNextRentPeriodStart,
  parseAmount,
  formatMoney,
  formatPercent,
  calculateForm4a,
  buildSummaryText
} = require("../landing/form-4a-calculator/form-4a-calculator.js");

function iso(date) {
  return toIsoDate(date);
}

function baseInput(overrides) {
  return Object.assign(
    {
      tenancyStart: "2026-01-01",
      lastIncrease: "",
      frequency: "monthly",
      dueDay: "1",
      serviceDate: "2027-01-01",
      method: "hand",
      currentRent: 900,
      proposedRent: 950
    },
    overrides || {}
  );
}

test("parseDate validates strict YYYY-MM-DD dates", () => {
  assert.equal(iso(parseDate("2027-03-01")), "2027-03-01");
  assert.equal(parseDate("2027-02-29"), null);
  assert.equal(parseDate("2028-02-29") && iso(parseDate("2028-02-29")), "2028-02-29");
  assert.equal(parseDate("01/03/2027"), null);
  assert.equal(parseDate(""), null);
  assert.equal(parseDate(null), null);
});

test("addMonthsClamped clamps to the end of shorter months", () => {
  assert.equal(iso(addMonthsClamped(parseDate("2026-01-31"), 2)), "2026-03-31");
  assert.equal(iso(addMonthsClamped(parseDate("2026-03-31"), 2)), "2026-05-31");
  assert.equal(iso(addMonthsClamped(parseDate("2026-11-30"), 2)), "2027-01-30");
  assert.equal(iso(addMonthsClamped(parseDate("2026-12-31"), 2)), "2027-02-28");
  assert.equal(iso(addMonthsClamped(parseDate("2027-12-31"), 2)), "2028-02-29");
  assert.equal(iso(addMonthsClamped(parseDate("2027-01-15"), 2)), "2027-03-15");
});

test("working days skip weekends", () => {
  assert.equal(isWorkingDay(parseDate("2026-12-18")), true); // Friday
  assert.equal(isWorkingDay(parseDate("2026-12-19")), false); // Saturday
  assert.equal(isWorkingDay(parseDate("2026-12-20")), false); // Sunday
  assert.equal(isWorkingDay(parseDate("2026-12-21")), true); // Monday
  assert.equal(iso(addWorkingDays(parseDate("2026-12-18"), 2)), "2026-12-22");
  assert.equal(iso(addWorkingDays(parseDate("2026-12-16"), 2)), "2026-12-18");
  assert.equal(iso(addWorkingDays(parseDate("2026-12-17"), 2)), "2026-12-21");
  assert.equal(iso(addWorkingDays(parseDate("2026-12-19"), 2)), "2026-12-22");
});

test("deemed service rules for hand, email and first-class post", () => {
  const friday = parseDate("2026-12-18");
  const saturday = parseDate("2026-12-19");
  const sunday = parseDate("2026-12-20");

  assert.equal(iso(getDeemedServiceDate(friday, "hand")), "2026-12-18");
  assert.equal(iso(getDeemedServiceDate(friday, "email")), "2026-12-18");
  assert.equal(iso(getDeemedServiceDate(saturday, "hand")), "2026-12-21");
  assert.equal(iso(getDeemedServiceDate(sunday, "email")), "2026-12-21");
  assert.equal(iso(getDeemedServiceDate(friday, "post")), "2026-12-22");
  assert.equal(iso(getDeemedServiceDate(saturday, "post")), "2026-12-22");
  assert.equal(iso(getDeemedServiceDate(parseDate("2026-12-16"), "post")), "2026-12-18");
});

test("next monthly rent period start matches due day including month end handling", () => {
  const start = (date, dueDay) =>
    iso(getNextRentPeriodStart(parseDate(date), "monthly", dueDay));

  assert.equal(start("2027-03-01", "1"), "2027-03-01");
  assert.equal(start("2027-03-02", "1"), "2027-04-01");
  assert.equal(start("2027-02-15", "15"), "2027-02-15");
  assert.equal(start("2027-02-16", "15"), "2027-03-15");
  assert.equal(start("2027-01-31", "31"), "2027-01-31");
  assert.equal(start("2027-02-01", "31"), "2027-02-28");
  assert.equal(start("2027-02-28", "31"), "2027-02-28");
  assert.equal(start("2027-02-01", "last"), "2027-02-28");
  assert.equal(start("2028-02-01", "30"), "2028-02-29");
  assert.equal(start("2027-12-31", "last"), "2027-12-31");
  assert.equal(start("2027-12-31", "1"), "2028-01-01");
});

test("weekly, fortnightly and 4-weekly align to the matching weekday", () => {
  const start = (date, frequency, dueDay) =>
    iso(getNextRentPeriodStart(parseDate(date), frequency, dueDay));

  // 2027-01-04 is a Monday; 2027-01-03 is a Sunday.
  assert.equal(start("2027-01-03", "weekly", "1"), "2027-01-04");
  assert.equal(start("2027-01-04", "weekly", "1"), "2027-01-04");
  assert.equal(start("2027-01-05", "weekly", "1"), "2027-01-11");
  assert.equal(start("2027-01-04", "fortnightly", "1"), "2027-01-04");
  assert.equal(start("2027-01-05", "fortnightly", "1"), "2027-01-11");
  assert.equal(start("2027-01-05", "4-weekly", "1"), "2027-01-11");
  assert.equal(start("2027-01-04", "weekly", "0"), "2027-01-10");
  assert.equal(start("2027-01-03", "weekly", "0"), "2027-01-03");
});

test("example: tenancy Jan 2026, served by hand Jan 2027, monthly due 1st", () => {
  const result = calculateForm4a(baseInput());
  assert.equal(result.ok, true);
  assert.equal(iso(result.deemedService), "2027-01-01");
  assert.equal(iso(result.noticeDate), "2027-03-01");
  assert.equal(iso(result.annualRuleDate), "2026-12-31");
  assert.equal(iso(result.bindingDate), "2027-03-01");
  assert.equal(result.governingRule, "notice");
  assert.equal(iso(result.earliestStart), "2027-03-01");
  assert.equal(result.alignmentDays, 0);
  assert.equal(result.rent.diff, 50);
  assert.ok(Math.abs(result.rent.percent - 5.555555) < 0.01);
  assert.equal(result.rent.annualEquivalentCurrent, 10800);
  assert.equal(result.rent.annualEquivalentProposed, 11400);
});

test("example: posted 30 Dec 2026 is deemed served 1 Jan 2027 (2 working days)", () => {
  const result = calculateForm4a(
    baseInput({ serviceDate: "2026-12-30", method: "post" })
  );
  assert.equal(result.ok, true);
  assert.equal(iso(result.deemedService), "2027-01-01");
  assert.equal(iso(result.noticeDate), "2027-03-01");
  assert.equal(iso(result.earliestStart), "2027-03-01");
});

test("52-week rule governs when it is later than the notice date, then aligns to rent day", () => {
  const result = calculateForm4a(
    baseInput({
      tenancyStart: "2026-06-06",
      lastIncrease: "2026-07-01",
      serviceDate: "2026-08-01", // Saturday -> deemed Monday 3 Aug 2026
      method: "hand",
      frequency: "monthly",
      dueDay: "1"
    })
  );
  assert.equal(result.ok, true);
  assert.equal(iso(result.deemedService), "2026-08-03");
  assert.equal(iso(result.noticeDate), "2026-10-03");
  assert.equal(iso(result.anchor), "2026-07-01");
  assert.equal(iso(result.annualRuleDate), "2027-06-30");
  assert.equal(result.governingRule, "annual");
  assert.equal(iso(result.bindingDate), "2027-06-30");
  assert.equal(iso(result.earliestStart), "2027-07-01");
  assert.equal(result.alignmentDays, 1);
});

test("blank last increase uses the tenancy start date for the 52-week rule", () => {
  const result = calculateForm4a(
    baseInput({
      tenancyStart: "2026-10-10",
      lastIncrease: "",
      serviceDate: "2026-11-10",
      method: "hand",
      dueDay: "10"
    })
  );
  assert.equal(result.ok, true);
  assert.equal(result.lastIncrease, null);
  assert.equal(iso(result.anchor), "2026-10-10");
  assert.equal(iso(result.annualRuleDate), "2027-10-09");
  assert.equal(result.governingRule, "annual");
  assert.equal(iso(result.earliestStart), "2027-10-10");
  assert.equal(result.alignmentDays, 1);
});

test("last increase later than tenancy start becomes the 52-week anchor", () => {
  const result = calculateForm4a(
    baseInput({
      tenancyStart: "2024-01-01",
      lastIncrease: "2026-04-01",
      serviceDate: "2026-05-01",
      method: "hand",
      dueDay: "1"
    })
  );
  assert.equal(result.ok, true);
  assert.equal(iso(result.anchor), "2026-04-01");
  assert.equal(iso(result.earliestStart), "2027-04-01");
});

test("weekly rent aligns to the due weekday after the binding date", () => {
  const result = calculateForm4a(
    baseInput({
      tenancyStart: "2026-01-05",
      serviceDate: "2027-01-04",
      method: "hand",
      frequency: "weekly",
      dueDay: "1"
    })
  );
  assert.equal(result.ok, true);
  assert.equal(iso(result.deemedService), "2027-01-04");
  assert.equal(iso(result.noticeDate), "2027-03-04");
  assert.equal(iso(result.annualRuleDate), "2027-01-04");
  assert.equal(iso(result.bindingDate), "2027-03-04");
  assert.equal(iso(result.earliestStart), "2027-03-08");
  assert.equal(result.alignmentDays, 4);
});

test("same date from both rules is reported as both", () => {
  // Tenancy start 2024-01-01 + 364 = 2024-12-30; serve 2024-10-30 (Wed) hand:
  // notice = 2024-12-30 (Mon) -> both rules give 2024-12-30.
  const result = calculateForm4a(
    baseInput({
      tenancyStart: "2024-01-01",
      serviceDate: "2024-10-30",
      method: "hand",
      dueDay: "30"
    })
  );
  assert.equal(result.ok, true);
  assert.equal(iso(result.noticeDate), "2024-12-30");
  assert.equal(iso(result.annualRuleDate), "2024-12-30");
  assert.equal(result.governingRule, "both");
  assert.equal(iso(result.earliestStart), "2024-12-30");
  assert.equal(result.alignmentDays, 0);
});

test("validation catches invalid inputs", () => {
  assert.deepEqual(Object.keys(calculateForm4a(baseInput({ tenancyStart: "" })).errors), ["tenancyStart"]);
  assert.ok(calculateForm4a(baseInput({ tenancyStart: "2027-02-30" })).errors.tenancyStart);
  assert.ok(calculateForm4a(baseInput({ lastIncrease: "2027-02-30" })).errors.lastIncrease);
  assert.ok(
    calculateForm4a(baseInput({ serviceDate: "2025-12-31" })).errors.serviceDate,
    "service before tenancy start"
  );
  assert.ok(calculateForm4a(baseInput({ serviceDate: "" })).errors.serviceDate);
  assert.ok(
    calculateForm4a(baseInput({ lastIncrease: "2025-12-31" })).errors.lastIncrease,
    "last increase before tenancy start"
  );
  assert.ok(
    calculateForm4a(baseInput({ lastIncrease: "2027-01-02" })).errors.lastIncrease,
    "last increase after service"
  );
  assert.ok(calculateForm4a(baseInput({ frequency: "" })).errors.frequency);
  assert.ok(calculateForm4a(baseInput({ dueDay: "32" })).errors.dueDay);
  assert.ok(calculateForm4a(baseInput({ dueDay: "" })).errors.dueDay);
  assert.ok(calculateForm4a(baseInput({ frequency: "weekly", dueDay: "7" })).errors.dueDay);
  assert.ok(calculateForm4a(baseInput({ dueDay: "last" })).ok === true);
  assert.ok(calculateForm4a(baseInput({ frequency: "weekly", dueDay: "last" })).errors.dueDay);
  assert.ok(calculateForm4a(baseInput({ method: "carrier pigeon" })).errors.method);
  assert.ok(calculateForm4a(baseInput({ currentRent: "0" })).errors.currentRent);
  assert.ok(calculateForm4a(baseInput({ currentRent: "-10" })).errors.currentRent);
  assert.ok(calculateForm4a(baseInput({ currentRent: "abc" })).errors.currentRent);
  assert.ok(calculateForm4a(baseInput({ proposedRent: "900" })).errors.proposedRent);
  assert.ok(calculateForm4a(baseInput({ proposedRent: "850" })).errors.proposedRent);
  assert.ok(calculateForm4a(baseInput({ proposedRent: "" })).errors.proposedRent);
});

test("rent parsing, money formatting and summary text", () => {
  assert.equal(parseAmount("£900"), 900);
  assert.equal(parseAmount("1,250.50"), 1250.5);
  assert.ok(Number.isNaN(parseAmount("")));
  assert.ok(Number.isNaN(parseAmount("-5")));
  assert.equal(formatMoney(900), "£900");
  assert.equal(formatMoney(1250.5), "£1,250.50");
  assert.equal(formatMoney(50), "£50");
  assert.equal(formatPercent(5.5555), "5.6%");

  const result = calculateForm4a(baseInput());
  const summary = buildSummaryText(result);
  assert.match(summary, /Earliest valid new rent start date: Monday 1 March 2027/);
  assert.match(summary, /£900/);
  assert.match(summary, /£950/);
  assert.match(summary, /\+£50/);
  assert.match(summary, /5\.6%/);
  assert.match(summary, /not legal advice/i);
});

/* --------------------------------------------------------------------------
   Page content, SEO and structured data
   -------------------------------------------------------------------------- */

function readPage() {
  return fs.readFileSync(PAGE, "utf8");
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function normalizeQuotes(text) {
  return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

test("Form 4A page has exact title, meta description, canonical and H1", () => {
  const html = readPage();
  assert.ok(html.includes("<title>Form 4A Rent Increase Calculator (2027): Earliest Start Date | SimplifyLet</title>"));
  assert.ok(
    html.includes(
      '<meta name="description" content="Free Form 4A (Section 13) rent increase calculator for landlords in England. Work out the earliest valid start date with 2 months\' notice, 52-week rules, and rent day alignment.">'
    )
  );
  assert.ok(
    html.includes('<link rel="canonical" href="https://simplifylet.co.uk/form-4a-calculator/">')
  );
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    decodeEntities(m[1].replace(/<[^>]+>/g, "").trim())
  );
  assert.deepEqual(h1s, [
    "Form 4A Rent Increase Calculator (England): Earliest Start Date & Rules"
  ]);
});

test("Form 4A JSON-LD has valid WebApplication, FAQPage and BreadcrumbList", () => {
  const html = readPage();
  const blocks = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)
  ];
  assert.equal(blocks.length, 1);
  const doc = JSON.parse(blocks[0][1]);
  assert.equal(doc["@context"], "https://schema.org");
  const graph = doc["@graph"];
  const byType = (type) => graph.find((node) => node["@type"] === type);

  const app = byType("WebApplication");
  assert.ok(app);
  assert.equal(app.url, "https://simplifylet.co.uk/form-4a-calculator/");
  assert.equal(app.offers.price, "0");
  assert.equal(app.offers.priceCurrency, "GBP");

  const faq = byType("FAQPage");
  assert.ok(faq);
  assert.equal(faq.mainEntity.length, 5);
  const visible = normalizeQuotes(decodeEntities(html.replace(/<[^>]+>/g, " ")));
  for (const q of faq.mainEntity) {
    assert.equal(q["@type"], "Question");
    assert.equal(q.acceptedAnswer["@type"], "Answer");
    assert.ok(
      visible.includes(normalizeQuotes(q.name)),
      `FAQ question not visible on page: ${q.name}`
    );
    assert.ok(
      visible.includes(normalizeQuotes(q.acceptedAnswer.text)),
      `FAQ answer not visible on page: ${q.name}`
    );
  }
  const questions = faq.mainEntity.map((q) => q.name).join(" ");
  assert.match(questions, /notice/i);
  assert.match(questions, /How often can I increase the rent/i);
  assert.match(questions, /Form 4 and Form 4A/i);
  assert.match(questions, /email/i);
  assert.match(questions, /market rent/i);

  const crumbs = byType("BreadcrumbList");
  assert.ok(crumbs);
  assert.equal(crumbs.itemListElement.length, 2);
  assert.equal(crumbs.itemListElement[1].item, "https://simplifylet.co.uk/form-4a-calculator/");
});

test("Form 4A page includes tool links, guide sections and no signup gate", () => {
  const html = readPage();
  assert.ok(
    html.includes(
      "https://assets.publishing.service.gov.uk/media/69eb2022606c20d412163366/Form_4A.pdf"
    ),
    "missing official Form 4A PDF link"
  );
  assert.ok(html.includes('href="../index.html#signup"'), "missing reminder CTA");
  assert.match(html, /Get a reminder 10 weeks before your next annual rent review/);
  assert.match(html, /How Form 4A \(Section 13\) works under the Renters’ Rights Act/);
  assert.match(html, /Service rules and proof-of-service checklist/);
  assert.match(html, /First-tier Tribunal \(Property Chamber\) challenge rules/);
  assert.match(html, /independent guide, not part of GOV\.UK/i);
  assert.ok(html.includes("form-4a-calculator.js"));
  assert.ok(html.includes('href="../privacy_policy.html"'));
});

test("Form 4A page local links resolve and sitemap/navigation include the page", () => {
  const html = readPage();
  const hrefs = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) =>
    decodeEntities(m[1])
  );
  for (const href of hrefs) {
    if (/^(https?:|mailto:|tel:|#)/i.test(href)) continue;
    const clean = href.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = clean.endsWith("/")
      ? path.join(path.dirname(PAGE), clean, "index.html")
      : path.resolve(path.dirname(PAGE), clean);
    assert.ok(fs.existsSync(target), `broken local link: ${href}`);
  }

  const sitemap = fs.readFileSync(path.join(LANDING, "sitemap.xml"), "utf8");
  assert.ok(
    sitemap.includes("<loc>https://simplifylet.co.uk/form-4a-calculator/</loc>"),
    "sitemap missing form 4a calculator"
  );

  for (const file of [
    "index.html",
    "mtd-check.html",
    "privacy_policy.html",
    "thank_you.html"
  ]) {
    const page = fs.readFileSync(path.join(LANDING, file), "utf8");
    assert.ok(
      page.includes('<a class="nav-link" href="form-4a-calculator/">Form 4A calculator</a>'),
      `${file}: missing top nav link`
    );
    assert.ok(
      page.includes('<a href="form-4a-calculator/">Form 4A calculator</a>'),
      `${file}: missing footer link`
    );
  }
  assert.ok(
    fs.readFileSync(path.join(LANDING, "index.html"), "utf8").includes('href="form-4a-calculator/"'),
    "homepage missing link"
  );

  const hub = fs.readFileSync(path.join(LANDING, "landlord-database", "index.html"), "utf8");
  assert.ok(hub.includes('href="../form-4a-calculator/"'), "hub missing nav/teaser link");
  assert.ok(hub.includes("Open the Form 4A calculator"), "hub missing teaser");
  const region = fs.readFileSync(
    path.join(LANDING, "landlord-database", "west-midlands", "index.html"),
    "utf8"
  );
  assert.ok(region.includes('href="../../form-4a-calculator/"'), "region page missing nav/teaser link");
  assert.ok(region.includes("Open the Form 4A calculator"), "region page missing teaser");

  assert.equal(diffDays(parseDate("2027-03-01"), parseDate("2027-03-08")), 7);
  assert.equal(iso(addDays(parseDate("2027-03-01"), 7)), "2027-03-08");
});
