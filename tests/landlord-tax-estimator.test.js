"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const PAGE_PATH = path.join(__dirname, "..", "landing", "landlord-tax-estimator.html");
const html = fs.readFileSync(PAGE_PATH, "utf8");

function loadApi() {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, "page must contain the inline calculator script");
  const context = { Intl, setTimeout, clearTimeout };
  context.window = context;
  new Function("window", "Intl", "setTimeout", "clearTimeout", match[1])(
    context,
    Intl,
    setTimeout,
    clearTimeout
  );
  return context.SimplifyLetTaxEstimator;
}

const api = loadApi();

test("parseMoney handles blanks, currency formatting and invalid input", () => {
  assert.equal(api.parseMoney(""), 0);
  assert.equal(api.parseMoney("  "), 0);
  assert.equal(api.parseMoney(null), 0);
  assert.equal(api.parseMoney(undefined), 0);
  assert.equal(api.parseMoney(0), 0);
  assert.equal(api.parseMoney("18000"), 18000);
  assert.equal(api.parseMoney("£18,000"), 18000);
  assert.equal(api.parseMoney(" £ 1,234.50 "), 1234.5);
  assert.ok(Number.isNaN(api.parseMoney("-1")));
  assert.ok(Number.isNaN(api.parseMoney("abc")));
  assert.ok(Number.isNaN(api.parseMoney("12.34.56")));
  assert.ok(Number.isNaN(api.parseMoney(Infinity)));
});

test("default scenario matches the worked 2026/27 vs 2027/28 figures", () => {
  const result = api.calculateTaxImpact(api.DEFAULTS);

  assert.equal(result.rentalProfit, 15000);
  assert.equal(result.totalIncome, 70000);
  assert.equal(result.personalAllowance, 12570);
  assert.equal(result.taxableTotal, 57430);
  assert.equal(result.creditBase, 6000);

  assert.deepEqual(result.years["2026/27"], {
    taxableRentalProfit: 15000,
    grossPropertyTax: 6000,
    section24Credit: 1200,
    netPropertyTax: 4800,
    realCashProfit: 4200
  });

  assert.deepEqual(result.years["2027/28"], {
    taxableRentalProfit: 15000,
    grossPropertyTax: 6600,
    section24Credit: 1440,
    netPropertyTax: 5160,
    realCashProfit: 3840
  });

  assert.deepEqual(result.difference, { annual: 360, monthly: 30 });
  assert.equal(result.mtd.code, "below");
});

test("Personal Allowance is applied to non-property income first, then rental profit stacks", () => {
  // £30,000 salary uses £17,430 of taxable income, leaving room in the basic band.
  const result = api.calculateTaxImpact({
    nonPropertyIncome: 30000,
    rentalIncome: 20000,
    expenses: 5000,
    mortgageInterest: 5000
  });

  assert.equal(result.taxableNonProperty, 17430);
  assert.equal(result.years["2026/27"].grossPropertyTax, 3000);
  assert.equal(result.years["2027/28"].grossPropertyTax, 3600);
  assert.equal(result.years["2026/27"].section24Credit, 1000);
  assert.equal(result.years["2027/28"].section24Credit, 1200);
});

test("Personal Allowance tapers by £1 per £2 of total net income over £100,000", () => {
  const result = api.calculateTaxImpact({
    nonPropertyIncome: 105000,
    rentalIncome: 15000,
    expenses: 0,
    mortgageInterest: 4000
  });

  assert.equal(result.totalIncome, 120000);
  assert.equal(result.personalAllowance, 2570);
  assert.equal(result.years["2026/27"].grossPropertyTax, 6000);
  assert.equal(result.years["2026/27"].section24Credit, 800);
  assert.equal(result.years["2026/27"].netPropertyTax, 5200);
});

test("additional rate and full allowance taper apply above £125,140", () => {
  const result = api.calculateTaxImpact({
    nonPropertyIncome: 120000,
    rentalIncome: 20000,
    expenses: 0,
    mortgageInterest: 6000
  });

  assert.equal(result.personalAllowance, 0);
  assert.equal(result.years["2026/27"].grossPropertyTax, 8743);
  assert.equal(result.years["2027/28"].grossPropertyTax, 9543);
  assert.equal(result.difference.annual, 560);
  assert.equal(result.years["2027/28"].realCashProfit, 5897);
});

test("rental losses are floored at £0 for tax and still reduce real cash profit", () => {
  const result = api.calculateTaxImpact({
    nonPropertyIncome: 40000,
    rentalIncome: 5000,
    expenses: 8000,
    mortgageInterest: 2000
  });

  assert.equal(result.rentalProfit, 0);
  assert.equal(result.years["2026/27"].grossPropertyTax, 0);
  assert.equal(result.years["2026/27"].section24Credit, 0);
  assert.equal(result.years["2026/27"].realCashProfit, -5000);
});

test("Section 24 credit is capped by mortgage interest, rental profit and income above PA", () => {
  const lowProfit = api.calculateTaxImpact({
    nonPropertyIncome: 40000,
    rentalIncome: 12000,
    expenses: 10000,
    mortgageInterest: 6000
  });
  // Rental profit is £2,000, so the credit base is £2,000 rather than £6,000.
  assert.equal(lowProfit.creditBase, 2000);
  assert.equal(lowProfit.years["2026/27"].section24Credit, 400);
  assert.equal(lowProfit.years["2027/28"].section24Credit, 480);

  const nilProfit = api.calculateTaxImpact({
    nonPropertyIncome: 0,
    rentalIncome: 12000,
    expenses: 0,
    mortgageInterest: 6000
  });
  assert.equal(nilProfit.personalAllowance, 12570);
  assert.equal(nilProfit.creditBase, 0);
  assert.equal(nilProfit.years["2026/27"].section24Credit, 0);
});

test("Making Tax Digital thresholds are strict: over £30,000 and over £50,000", () => {
  assert.equal(api.getMtdStatus(30000).code, "below");
  assert.equal(api.getMtdStatus(30001).code, "from-2027");
  assert.equal(api.getMtdStatus(50000).code, "from-2027");
  assert.equal(api.getMtdStatus(50001).code, "already");
});

test("page uses the UK landlord tax calculator title, description, H1 and WebApplication name", () => {
  assert.ok(
    html.includes(
      "<title>UK Landlord Tax Calculator (2026/27 &amp; April 2027 Rental Tax) | SimplifyLet</title>"
    )
  );
  assert.ok(
    html.includes(
      'meta name="description" content="Free UK landlord tax calculator for England, Wales and Northern Ireland. Compare 2026/27 vs April 2027 rental income tax rates (24% &amp; 44%), Section 24 relief and net profit."'
    )
  );
  assert.ok(
    html.includes(
      'id="page-title">UK Landlord Tax Calculator <span>(2026/27 &amp; April 2027 Rates)</span>'
    )
  );
  assert.ok(html.includes("rental income tax calculator"));
  assert.ok(html.includes("buy to let tax calculator"));
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, "missing JSON-LD");
  const app = JSON.parse(ld[1])["@graph"].find(
    (node) => node["@type"] === "WebApplication"
  );
  assert.ok(app, "missing WebApplication JSON-LD");
  assert.equal(app.name, "UK Landlord Tax Calculator (2026/27 & April 2027 Rates)");
});

test("page includes the required disclaimer, defaults, live regions and palette", () => {
  assert.ok(
    html.includes(
      "Illustrative estimate for individual landlords in England, Wales, and Northern Ireland based on published GOV.UK rates. Not personal tax advice."
    )
  );
  assert.ok(html.includes('aria-live="polite"'), "page should have ARIA live regions");
  assert.ok(html.includes('value="55,000"'));
  assert.ok(html.includes('value="18,000"'));
  assert.ok(html.includes('value="3,000"'));
  assert.ok(html.includes('value="6,000"'));
  assert.ok(html.includes("Plus Jakarta Sans"));
  assert.ok(html.includes("#1F5E4A"));
  assert.ok(html.includes("#E0A458"));
  assert.ok(html.includes("#A86E22"));
  assert.ok(html.includes("#F9FAF9"));
  assert.ok(html.includes("#1A2421"));
  assert.ok(!/<script[^>]+src=/.test(html), "page must not load external scripts");

  // Uses the standard SimplifyLet logo and site navigation.
  assert.ok(html.includes('class="brand__logo" src="assets/simplifylet-logo.svg"'));
  assert.ok(html.includes('class="site-header"'));
  assert.ok(html.includes('class="site-nav"'));
  assert.ok(!html.includes('class="topbar"'));
  for (const href of [
    "landlord-database/",
    "form-4a-calculator/",
    "mtd-check.html",
    "guides/",
    "guides/april-2027-landlord-tax-changes/",
    "privacy_policy.html"
  ]) {
    assert.ok(html.includes(`href="${href}"`), `estimator missing site link: ${href}`);
  }
});

test("estimator page includes a visible FAQ section with matching FAQPage schema", () => {
  assert.ok(html.includes('id="faq-title"'));
  assert.ok(html.includes("Landlord tax estimator FAQs"));
  assert.equal((html.match(/<details class="faq-item">/g) || []).length, 6);

  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, "missing JSON-LD");
  const data = JSON.parse(ld[1]);
  const graph = data["@graph"];
  assert.ok(graph.some((node) => node["@type"] === "WebApplication"));
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  assert.ok(faq, "missing FAQPage JSON-LD");
  assert.equal(faq.mainEntity.length, 6);
  for (const item of faq.mainEntity) {
    assert.equal(item["@type"], "Question");
    assert.ok(item.name.length > 10);
    assert.ok(item.acceptedAnswer.text.length > 30);
    assert.ok(html.includes(item.name), `FAQ question not visible: ${item.name}`);
  }
});
