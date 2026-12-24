// @ts-check

/**
 * Static site generator for the SimplifyLet landlord database pages.
 *
 * Usage:
 *   node scripts/build-landlord-database.mjs          write pages, sitemap and robots
 *   node scripts/build-landlord-database.mjs --check  fail if output is out of date
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import {
  REGIONS,
  HUB_FAQS,
  FACTS,
  CHECKLIST,
  ELIGIBILITY,
  SITE_ORIGIN,
  RULES_CHECKED,
  GOV_UK_SERVICE_URL,
  GOV_UK_GUIDANCE_URL,
  countCouncils,
  getCouncilLicensing
} from "../src/landlord-database/regions.mjs";
import {
  GUIDES,
  GUIDES_LAST_CHECKED_ISO,
  guideUrl,
  guidesHubUrl
} from "../src/content/guides.mjs";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const LANDING_DIR = path.join(ROOT, "landing");
const HUB_DIR = path.join(LANDING_DIR, "landlord-database");

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

/** Escape text for safe interpolation into HTML. */
function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Serialise JSON-LD safely so it can never close its script tag. */
function safeJsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function hubUrl() {
  return `${SITE_ORIGIN}/landlord-database/`;
}

function regionUrl(slug) {
  return `${SITE_ORIGIN}/landlord-database/${slug}/`;
}

function breadcrumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function faqPageLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a
      }
    }))
  };
}

const CHECK_ICON = `<svg class="ldb-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F5C46" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

const GTM_HEAD = `  <!-- Google Tag Manager -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5T293J4D"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>`;

const FONTS = `  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">`;

/**
 * Shared document shell.
 * @param {Object} options
 * @param {string} options.title
 * @param {string} options.description
 * @param {string} options.canonical
 * @param {string} options.assetBase   "" for site root pages, "../" or "../../"
 * @param {string} options.homeHref
 * @param {string} options.hubHref
 * @param {string} options.mtdHref
 * @param {string} options.form4aHref
 * @param {string} options.guidesHref
 * @param {string} options.rentersRightsHref
 * @param {string} options.taxGuideHref
 * @param {string} options.privacyHref
 * @param {boolean} options.isHub
 * @param {string} options.content    inner HTML for <main>
 * @param {Object} options.jsonLd
 */
const CHEVRON_ICON = `<svg class="nav-dropdown__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;

function renderRegionsDropdown(hubHref, hubCurrent) {
  const items = REGIONS.map(
    (region) =>
      `              <li><a href="${esc(hubHref)}${esc(region.slug)}/">${esc(region.name)}</a></li>`
  ).join("\n");
  return `          <div class="nav-dropdown">
            <a class="nav-link nav-dropdown__toggle" href="${hubHref}"${hubCurrent} aria-haspopup="true">Landlord database${CHEVRON_ICON}</a>
            <ul class="nav-dropdown__menu">
              <li><a class="nav-dropdown__all" href="${hubHref}">All regions and dates</a></li>
${items}
            </ul>
          </div>`;
}

function renderGuidesDropdown(guidesHref) {
  const items = GUIDES.map(
    (guide) =>
      `              <li><a href="${esc(guidesHref)}${esc(guide.slug)}/">${esc(guide.menuLabel)}</a></li>`
  ).join("\n");
  return `          <div class="nav-dropdown">
            <a class="nav-link nav-dropdown__toggle" href="${guidesHref}" aria-haspopup="true">Guides${CHEVRON_ICON}</a>
            <ul class="nav-dropdown__menu">
              <li><a class="nav-dropdown__all" href="${guidesHref}">All landlord guides</a></li>
${items}
            </ul>
          </div>`;
}

function renderDocument(options) {
  const {
    title,
    description,
    canonical,
    assetBase,
    homeHref,
    hubHref,
    mtdHref,
    form4aHref,
    guidesHref,
    rentersRightsHref,
    taxGuideHref,
    privacyHref,
    isHub,
    content,
    jsonLd
  } = options;

  const hubCurrent = isHub ? ' aria-current="page"' : "";

  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#F7F5EF">
  <meta name="google-site-verification" content="2RzqeobZAun4qhyHruNU0u2xsE9BzRgr6iRxezFfVTE">
  <link rel="icon" type="image/png" href="${assetBase}assets/favicon.png">
  <link rel="apple-touch-icon" href="${assetBase}assets/favicon.png">
  <link rel="canonical" href="${esc(canonical)}">

  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:site_name" content="SimplifyLet">
  <meta property="og:locale" content="en_GB">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">

${FONTS}
  <link rel="stylesheet" href="${assetBase}styles.css">

${GTM_HEAD}

  <script type="application/ld+json">
${safeJsonLd(jsonLd)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="page" id="top">

    <!-- Nav -->
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="${homeHref}">
          <img class="brand__logo" src="${assetBase}assets/simplifylet-logo.svg" alt="SimplifyLet — home" width="190" height="52">
        </a>
        <nav class="site-nav" aria-label="Main">
          <a class="nav-link" href="${rentersRightsHref}">Renters' Rights Act</a>
          <a class="nav-link" href="${taxGuideHref}">April 2027 tax changes</a>
${renderRegionsDropdown(hubHref, hubCurrent)}
          <a class="nav-link" href="${form4aHref}">Form 4A calculator</a>
          <a class="nav-link" href="${mtdHref}">MTD check</a>
${renderGuidesDropdown(guidesHref)}
          <a class="nav-link" href="${homeHref}#signup">Get the registration checklist</a>
        </nav>
      </div>
    </header>

    <main id="main">
${content}
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <p class="site-footer__legal">General information for landlords in England, not legal or tax advice. Rules and dates change, so check GOV.UK for the latest position.</p>
        <p class="site-footer__meta">SimplifyLet · contact@simplifylet.co.uk</p>
        <nav class="site-footer__links" aria-label="Footer">
          <a href="${rentersRightsHref}">Renters' Rights Act</a>
          <a href="${taxGuideHref}">April 2027 tax changes</a>
          <a href="${homeHref}">Home</a>
          <a href="${hubHref}"${hubCurrent}>Landlord database</a>
          <a href="${form4aHref}">Form 4A calculator</a>
          <a href="${mtdHref}">MTD check</a>
          <a href="${guidesHref}">Guides</a>
          <a href="${privacyHref}">Privacy policy</a>
        </nav>
      </div>
    </footer>

  </div>
</body>
</html>
`;
}

function renderBreadcrumb(items) {
  const parts = items.map((item, index) => {
    const isLast = index === items.length - 1;
    if (isLast) {
      return `<li aria-current="page">${esc(item.name)}</li>`;
    }
    return `<li><a href="${item.href}">${esc(item.name)}</a></li>`;
  });
  return `      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol class="breadcrumb__list">
          ${parts.join("\n          ")}
        </ol>
      </nav>`;
}

function renderFacts() {
  return `        <section class="ldb-facts" aria-labelledby="ldb-facts-title">
          <h2 class="ldb-facts__title" id="ldb-facts-title">Key facts for landlords in England</h2>
          <dl class="ldb-facts__grid">
            <div class="ldb-fact">
              <dt>Rollout starts</dt>
              <dd>15 December 2026 (West Midlands first)</dd>
            </div>
            <div class="ldb-fact">
              <dt>Registration deadlines</dt>
              <dd>Regional deadlines from 14 March 2027; final deadline 14 November 2027</dd>
            </div>
            <div class="ldb-fact">
              <dt>Annual fee</dt>
              <dd>${esc(FACTS.fee)}</dd>
            </div>
            <div class="ldb-fact">
              <dt>Keeping details current</dt>
              <dd>${esc(FACTS.updateRule)}</dd>
            </div>
            <div class="ldb-fact ldb-fact--wide">
              <dt>Penalties</dt>
              <dd>${esc(FACTS.penalty)}</dd>
            </div>
          </dl>
        </section>`;
}

function factsForRegion(region) {
  return `        <section class="ldb-facts" aria-labelledby="ldb-facts-title">
          <h2 class="ldb-facts__title" id="ldb-facts-title">Key facts for the ${esc(region.name)}</h2>
          <dl class="ldb-facts__grid">
            <div class="ldb-fact">
              <dt>Registration opens</dt>
              <dd>${esc(region.openDate)}</dd>
            </div>
            <div class="ldb-fact">
              <dt>Deadline to register</dt>
              <dd>${esc(region.deadlineDate)} (before midnight)</dd>
            </div>
            <div class="ldb-fact">
              <dt>Annual fee</dt>
              <dd>${esc(FACTS.fee)}</dd>
            </div>
            <div class="ldb-fact">
              <dt>Keeping details current</dt>
              <dd>${esc(FACTS.updateRule)}</dd>
            </div>
            <div class="ldb-fact ldb-fact--wide">
              <dt>Penalties</dt>
              <dd>${esc(FACTS.penalty)}</dd>
            </div>
          </dl>
        </section>`;
}

function renderEligibility(heading) {
  const notes = ELIGIBILITY.notes
    .map((note) => `<li>${esc(note)}</li>`)
    .join("\n            ");
  return `        <section class="ldb-section" id="eligibility" aria-labelledby="ldb-eligibility-title">
          <h2 id="ldb-eligibility-title">${esc(heading)}</h2>
          <div class="ldb-eligibility">
            <div class="ldb-eligibility__card">
              <h3>Occupied properties</h3>
              <p>${esc(ELIGIBILITY.occupied)}</p>
            </div>
            <div class="ldb-eligibility__card">
              <h3>Empty properties</h3>
              <p>${esc(ELIGIBILITY.empty)}</p>
            </div>
          </div>
          <ul class="ldb-notes">
            ${notes}
          </ul>
          <p class="ldb-source-line">Source: <a href="${GOV_UK_GUIDANCE_URL}" target="_blank" rel="noopener noreferrer">GOV.UK guidance for landlords</a> and the <a href="${GOV_UK_SERVICE_URL}" target="_blank" rel="noopener noreferrer">Register your rental property service</a>, checked ${esc(RULES_CHECKED)}.</p>
        </section>`;
}

function renderChecklist() {
  const items = CHECKLIST.map(
    (item) => `<li>${CHECK_ICON}<span>${esc(item)}</span></li>`
  ).join("\n            ");
  return `        <section class="ldb-section" id="checklist" aria-labelledby="ldb-checklist-title">
          <h2 id="ldb-checklist-title">Free pre-registration checklist</h2>
          <p class="ldb-section__intro">Gather these details before you start so the registration is quicker to complete. Nothing here is gated, and you do not need to sign up to use it.</p>
          <ul class="ldb-checklist">
            ${items}
          </ul>
        </section>`;
}

function renderFaqs(faqs, heading, id) {
  const items = faqs
    .map(
      (faq) => `            <details class="ldb-faq">
              <summary>${esc(faq.q)}</summary>
              <div class="ldb-faq__answer">
                <p>${esc(faq.a)}</p>
              </div>
            </details>`
    )
    .join("\n");
  return `        <section class="ldb-section" id="${id}" aria-labelledby="ldb-${id}-title">
          <h2 id="ldb-${id}-title">${esc(heading)}</h2>
          <div class="ldb-faqs">
${items}
          </div>
        </section>`;
}

function renderCta(title, signupHref) {
  return `        <section class="ldb-cta" aria-labelledby="ldb-cta-title">
          <div class="ldb-cta__copy">
            <h2 class="ldb-cta__title" id="ldb-cta-title">${esc(title)}</h2>
            <p class="ldb-cta__text">Get the free Renters’ Rights Act registration checklist by email, with plain-English updates. You do not need to sign up to read this guide.</p>
          </div>
          <a class="btn btn--primary ldb-cta__button" href="${signupHref}">Get the free registration checklist</a>
        </section>`;
}

function renderForm4aTeaser(base) {
  return `        <section class="ldb-tool-teaser" aria-labelledby="ldb-tool-teaser-title">
          <div class="ldb-tool-teaser__copy">
            <p class="ldb-tool-teaser__eyebrow">Free tool</p>
            <h2 class="ldb-tool-teaser__title" id="ldb-tool-teaser-title">Raising the rent? Check your earliest Form 4A start date</h2>
            <p class="ldb-tool-teaser__text">From 1 May 2026 private landlords in England use Form 4A for rent increases under the section 13 process. Our free calculator works out the earliest valid start date with 2 months’ notice, the 52-week rule and rent day alignment — no signup needed.</p>
          </div>
          <a class="btn btn--primary ldb-tool-teaser__button" href="${base}form-4a-calculator/">Open the Form 4A calculator</a>
        </section>`;
}

function renderRegionNav(assetDepth, currentSlug) {
  const links = REGIONS.map((region) => {
    const href = assetDepth === 1 ? `${region.slug}/` : `../${region.slug}/`;
    const current = region.slug === currentSlug ? ' aria-current="page"' : "";
    const currentClass = region.slug === currentSlug ? " ldb-region-card--current" : "";
    return `            <li>
              <a class="ldb-region-card${currentClass}" href="${href}"${current}>
                <span class="ldb-region-card__name">${esc(region.name)}</span>
                <span class="ldb-region-card__dates">${esc(region.openDate)} – ${esc(region.deadlineDate)}</span>
              </a>
            </li>`;
  }).join("\n");

  return `        <section class="ldb-section" id="regions" aria-labelledby="ldb-regions-title">
          <h2 id="ldb-regions-title">Landlord database pages for every English region</h2>
          <p class="ldb-section__intro">Registration rolls out region by region. Choose your region for councils, rental cities, local licensing and FAQs.</p>
          <nav aria-label="Landlord database regions">
            <ul class="ldb-region-grid">
${links}
            </ul>
          </nav>
        </section>`;
}

function renderSourceNote() {
  return `        <p class="ldb-disclaimer"><strong>SimplifyLet is an independent guide, not GOV.UK, HMRC or any government body.</strong> This page is general information for private landlords in England, not legal or tax advice. Rules, fees and local licensing designations can change, so confirm the current position on GOV.UK and with the relevant council before acting. Rules checked ${esc(RULES_CHECKED)}.</p>`;
}

/* --------------------------------------------------------------------------
   Region page
   -------------------------------------------------------------------------- */

function renderCouncilLicensingTable(region) {
  const rows = region.councils
    .flatMap((group) =>
      group.councils.map((council) => {
        const licensing = getCouncilLicensing(council);
        return `                  <tr><th scope="row">${esc(council)}</th><td>${esc(group.area)}</td><td>${esc(licensing.selective)}</td><td>${esc(licensing.additionalHmo)}</td><td>Yes — £65 per property per year (separate from council licences)</td></tr>`;
      })
    )
    .join("\n");
  const councilCount = countCouncils(region);
  const scopeLabel =
    region.slug === "london"
      ? "all 32 London boroughs and the City of London"
      : `all ${councilCount} councils listed for the region`;
  return `          <h3 class="ldb-subheading" id="council-licensing-table">Local council licensing table for the ${esc(region.name)}: selective licensing and additional HMO checks</h3>
          <p class="ldb-section__intro">This table covers ${scopeLabel} and notes the selective licensing and additional HMO licensing schemes to check alongside the national £65 landlord database. Mandatory HMO licensing applies in every council area and is separate from both local schemes and the national register. Where the table says “Check current designation”, the council sets its own scheme areas, fees and exemptions — confirm the property’s postcode on the council’s property licensing map before letting. Designations change, so always check the council’s current page before relying on this table.</p>
          <div class="guide-table-wrap">
            <table class="guide-table ldb-table">
              <caption class="visually-hidden">Selective licensing and additional HMO licensing by council in the ${esc(region.name)}</caption>
              <thead>
                <tr>
                  <th scope="col">Council / London borough</th>
                  <th scope="col">Area</th>
                  <th scope="col">Selective licensing (council scheme)</th>
                  <th scope="col">Additional HMO licensing (council scheme)</th>
                  <th scope="col">National landlord database</th>
                </tr>
              </thead>
              <tbody>
${rows}
              </tbody>
            </table>
          </div>`;
}

function renderNextRegionBanner() {
  return `        <section class="ldb-next-up" aria-labelledby="ldb-next-up-title">
          <p class="ldb-next-up__eyebrow">Opens next · 15 January 2027</p>
          <h2 class="ldb-next-up__title" id="ldb-next-up-title">East of England landlord registration opens 15 January 2027</h2>
          <p class="ldb-next-up__text">Landlords in Bedfordshire, Cambridgeshire, Essex, Hertfordshire, Norfolk and Suffolk have until <strong>14 April 2027</strong> to register each occupied rental property on the national £65-per-property database. <a href="east-of-england/">See the East of England dates, councils and local licensing table</a>.</p>
        </section>`;
}

function renderRegionPage(region) {
  const base = "../../";
  const canonical = regionUrl(region.slug);
  const title = `Landlord database ${region.name}: dates, £65 fee and councils | SimplifyLet`;
  const description = `Landlord database registration in the ${region.name}: opens ${region.openDate}, deadline ${region.deadlineDate}. £65 per property a year, every council's selective licensing and additional HMO checks, and the 28-day update rule.`;

  const councilsHtml = region.councils
    .map(
      (group) => `            <div class="ldb-council-group">
              <h3>${esc(group.area)}</h3>
              <ul>
${group.councils.map((council) => `                <li>${esc(council)}</li>`).join("\n")}
              </ul>
            </div>`
    )
    .join("\n");

  const citiesHtml = region.cities
    .map((city) => `              <li>${esc(city)}</li>`)
    .join("\n");

  const licensingHtml = region.licensing
    .map(
      (item) => `            <div class="ldb-licensing-card">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.body)}</p>
            </div>`
    )
    .join("\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Landlord database", url: hubUrl() },
        { name: region.name, url: canonical }
      ]),
      faqPageLd(region.faqs)
    ]
  };

  const content = `      <div class="container ldb-page">
${renderBreadcrumb([
    { name: "Home", href: `${base}index.html` },
    { name: "Landlord database", href: "../" },
    { name: region.name }
  ])}
        <section class="ldb-hero" aria-labelledby="ldb-title">
          <p class="hero__badge">Region guide · Opens ${esc(region.openDate)}</p>
          <h1 class="ldb-hero__title" id="ldb-title">Landlord database registration in the ${esc(region.name)}</h1>
          <p class="ldb-hero__lead">${esc(region.intro)}</p>
        </section>

${factsForRegion(region)}

        <section class="ldb-section" id="councils" aria-labelledby="ldb-councils-title">
          <h2 id="ldb-councils-title">Councils and major rental cities in the ${esc(region.name)}</h2>
          <p class="ldb-section__intro">The ${esc(region.name)} registration region covers ${countCouncils(region)} upper-tier and unitary councils. Local council boundaries matter for licensing and enforcement, while registration itself is handled through the national GOV.UK service.</p>
${renderCouncilLicensingTable(region)}
          <h3 class="ldb-subheading">Councils by area</h3>
          <div class="ldb-council-grid">
${councilsHtml}
          </div>
          <h3 class="ldb-subheading">Major rental cities and towns</h3>
          <ul class="ldb-city-list">
${citiesHtml}
          </ul>
        </section>

${renderEligibility(`Who needs to register in the ${region.name}?`)}

${renderChecklist()}

        <section class="ldb-section" id="licensing" aria-labelledby="ldb-licensing-title">
          <h2 id="ldb-licensing-title">Local licensing to check in the ${esc(region.name)}</h2>
          <p class="ldb-section__intro">Local licensing is separate from the landlord database. These callouts are a starting point only: check the relevant council’s current scheme map, because designations and exemptions change.</p>
          <div class="ldb-licensing-grid">
${licensingHtml}
          </div>
        </section>

${renderFaqs(region.faqs, `${region.name} landlord database FAQs`, "faqs")}

${renderForm4aTeaser(base)}

${renderCta(`Get ready before ${region.deadlineDate}`, `${base}index.html#signup`)}

${renderRegionNav(2, region.slug)}

${renderSourceNote()}
      </div>`;

  return renderDocument({
    title,
    description,
    canonical,
    assetBase: base,
    homeHref: `${base}index.html`,
    hubHref: "../",
    mtdHref: `${base}mtd-check.html`,
    form4aHref: `${base}form-4a-calculator/`,
    guidesHref: `${base}guides/`,
    rentersRightsHref: `${base}guides/renters-rights-act-2026-landlord-guide/`,
    taxGuideHref: `${base}guides/april-2027-landlord-tax-changes/`,
    privacyHref: `${base}privacy_policy.html`,
    isHub: false,
    content,
    jsonLd
  });
}

/* --------------------------------------------------------------------------
   Hub page
   -------------------------------------------------------------------------- */

function renderHubPage() {
  const base = "../";
  const canonical = hubUrl();
  const title = "Landlord database registration by region: dates, fees and councils | SimplifyLet";
  const description =
    "Register your rental property in England: rollout dates for all 9 regions, £65 per property fee, 28-day update rule, councils and a free pre-registration checklist.";

  const rolloutCards = REGIONS.map((region) => {
    const isNext = region.slug === "east-of-england";
    const cardClass = isNext ? "ldb-rollout-card ldb-rollout-card--next" : "ldb-rollout-card";
    const nextLabel = isNext ? " · Opens next" : "";
    return `            <li>
              <a class="${cardClass}" href="${region.slug}/">
                <span class="ldb-rollout-card__name">${esc(region.name)}</span>
                <span class="ldb-rollout-card__dates">Opens ${esc(region.openDate)} · Deadline ${esc(region.deadlineDate)}${nextLabel}</span>
                <span class="ldb-rollout-card__meta">${countCouncils(region)} upper-tier and unitary councils · Read the ${esc(region.name)} guide</span>
              </a>
            </li>`;
  }).join("\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Landlord database", url: canonical }
      ]),
      faqPageLd(HUB_FAQS),
      {
        "@type": "ItemList",
        name: "Landlord database regions in England",
        itemListElement: REGIONS.map((region, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `Landlord database registration in the ${region.name}`,
          url: regionUrl(region.slug)
        }))
      }
    ]
  };

  const content = `      <div class="container ldb-page">
${renderBreadcrumb([
    { name: "Home", href: `${base}index.html` },
    { name: "Landlord database" }
  ])}
        <section class="ldb-hero" aria-labelledby="ldb-title">
          <p class="hero__badge">Register your rental property · England</p>
          <h1 class="ldb-hero__title" id="ldb-title">Landlord database registration by region in England</h1>
          <p class="ldb-hero__lead">Private landlords in England must register themselves and each occupied rental property on the government’s Register your rental property service. Registration rolls out across nine regions from 15 December 2026 to 14 November 2027, starting in the West Midlands and opening next in the East of England on 15 January 2027. Pick your region below for exact dates, councils, local licensing and a free checklist.</p>
        </section>

${renderNextRegionBanner()}

${renderFacts()}

        <section class="ldb-section" id="rollout" aria-labelledby="ldb-rollout-title">
          <h2 id="ldb-rollout-title">Rollout dates by region</h2>
          <p class="ldb-section__intro">Each region has a three-month registration window. The West Midlands is first, opening on 15 December 2026, followed by the East of England on 15 January 2027 and the East Midlands on 15 February 2027.</p>
          <ul class="ldb-rollout-grid">
${rolloutCards}
          </ul>
        </section>

${renderEligibility("Who needs to register?")}

${renderChecklist()}

${renderFaqs(HUB_FAQS, "Landlord database FAQs", "faqs")}

${renderForm4aTeaser(base)}

${renderCta("Get ready for your region’s deadline", `${base}index.html#signup`)}

${renderRegionNav(1, null)}

${renderSourceNote()}
      </div>`;

  return renderDocument({
    title,
    description,
    canonical,
    assetBase: base,
    homeHref: `${base}index.html`,
    hubHref: "./",
    mtdHref: `${base}mtd-check.html`,
    form4aHref: `${base}form-4a-calculator/`,
    guidesHref: `${base}guides/`,
    rentersRightsHref: `${base}guides/renters-rights-act-2026-landlord-guide/`,
    taxGuideHref: `${base}guides/april-2027-landlord-tax-changes/`,
    privacyHref: `${base}privacy_policy.html`,
    isHub: true,
    content,
    jsonLd
  });
}

/* --------------------------------------------------------------------------
   Sitemap and robots.txt
   -------------------------------------------------------------------------- */

/** Date the static pages and shared site navigation last changed. */
const STATIC_PAGES_LAST_MODIFIED_ISO = "2026-12-22";

function renderSitemap(dbLastmod) {
  const staticLastmod = STATIC_PAGES_LAST_MODIFIED_ISO;
  const entries = [
    { loc: `${SITE_ORIGIN}/`, lastmod: staticLastmod },
    { loc: hubUrl(), lastmod: dbLastmod },
    ...REGIONS.map((region) => ({
      loc: regionUrl(region.slug),
      lastmod: dbLastmod
    })),
    { loc: guidesHubUrl(), lastmod: GUIDES_LAST_CHECKED_ISO },
    ...GUIDES.map((guide) => ({
      loc: guideUrl(guide.slug),
      lastmod: GUIDES_LAST_CHECKED_ISO
    })),
    { loc: `${SITE_ORIGIN}/form-4a-calculator/`, lastmod: staticLastmod },
    { loc: `${SITE_ORIGIN}/mtd-check.html`, lastmod: staticLastmod },
    { loc: `${SITE_ORIGIN}/landlord-tax-estimator.html`, lastmod: staticLastmod },
    { loc: `${SITE_ORIGIN}/landlord-pack/`, lastmod: "2026-12-23" },
    { loc: `${SITE_ORIGIN}/privacy_policy.html`, lastmod: staticLastmod }
  ];
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${esc(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

/* --------------------------------------------------------------------------
   Build
   -------------------------------------------------------------------------- */

function isoDateFromChecked(dateText) {
  const parsed = new Date(`${dateText} UTC`);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid RULES_CHECKED date: ${dateText}`);
  }
  return parsed.toISOString().slice(0, 10);
}

/**
 * Compute all generated files as { absolutePath: content }.
 * @returns {Promise<Map<string, string>>}
 */
export async function buildOutputs() {
  /** @type {Map<string, string>} */
  const outputs = new Map();

  outputs.set(path.join(HUB_DIR, "index.html"), renderHubPage());
  for (const region of REGIONS) {
    outputs.set(
      path.join(HUB_DIR, region.slug, "index.html"),
      renderRegionPage(region)
    );
  }
  outputs.set(
    path.join(LANDING_DIR, "sitemap.xml"),
    renderSitemap(isoDateFromChecked(RULES_CHECKED))
  );
  outputs.set(path.join(LANDING_DIR, "robots.txt"), renderRobots());

  return outputs;
}

async function run() {
  const checkOnly = process.argv.includes("--check");
  const outputs = await buildOutputs();
  /** @type {string[]} */
  const stale = [];

  for (const [file, content] of outputs) {
    if (checkOnly) {
      let existing = null;
      try {
        existing = await readFile(file, "utf8");
      } catch {
        existing = null;
      }
      if (existing !== content) {
        stale.push(path.relative(ROOT, file));
      }
    } else {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, content, "utf8");
    }
  }

  if (checkOnly) {
    if (stale.length > 0) {
      console.error(
        "Landlord database output is out of date. Run `node scripts/build-landlord-database.mjs`."
      );
      for (const file of stale) console.error(`  ${file}`);
      process.exitCode = 1;
    } else {
      console.log(`Landlord database output is up to date (${outputs.size} files).`);
    }
  } else {
    console.log(`Generated ${outputs.size} files:`);
    for (const file of outputs.keys()) {
      console.log(`  ${path.relative(ROOT, file)}`);
    }
  }
}

const isMain =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  run().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
