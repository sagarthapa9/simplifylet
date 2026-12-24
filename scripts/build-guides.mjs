// @ts-check

/**
 * Static site generator for the SimplifyLet Landlord Guides hub
 * and the individual guide pages under /guides/[slug]/.
 *
 * Usage:
 *   node scripts/build-guides.mjs          write the hub and guide pages
 *   node scripts/build-guides.mjs --check  fail if output is out of date
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { REGIONS } from "../src/landlord-database/regions.mjs";
import {
  GUIDES,
  GUIDES_DISCLAIMER,
  GUIDES_LAST_CHECKED,
  GUIDES_LAST_CHECKED_ISO,
  GUIDES_LAST_CHECKED_LABEL,
  SITE_ORIGIN,
  guideUrl,
  guidesHubUrl
} from "../src/content/guides.mjs";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const LANDING_DIR = path.join(ROOT, "landing");
const GUIDES_DIR = path.join(LANDING_DIR, "guides");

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

/** Rewrite root-relative links so they work from a page at the given depth. */
function rewriteHref(href, assetBase) {
  if (href.startsWith("/")) return `${assetBase}${href.slice(1)}`;
  return href;
}

/**
 * Render the small inline markup used by guide copy:
 *   [label](href)  link
 *   **text**       bold
 */
function renderInline(text, assetBase) {
  const token = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  return String(text)
    .split(token)
    .map((part) => {
      if (!part) return "";
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const label = esc(link[1]);
        const rawHref = link[2];
        const href = rewriteHref(rawHref, assetBase);
        if (/^https?:/i.test(href)) {
          return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
        }
        return `<a href="${esc(href)}">${label}</a>`;
      }
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold) return `<strong>${esc(bold[1])}</strong>`;
      return esc(part);
    })
    .join("");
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

/* --------------------------------------------------------------------------
   Shared document shell
   -------------------------------------------------------------------------- */

const CHEVRON_ICON = `<svg class="nav-dropdown__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;

function renderRegionsDropdown(hubHref) {
  const items = REGIONS.map(
    (region) =>
      `              <li><a href="${esc(hubHref)}${esc(region.slug)}/">${esc(region.name)}</a></li>`
  ).join("\n");
  return `          <div class="nav-dropdown">
            <a class="nav-link nav-dropdown__toggle" href="${hubHref}" aria-haspopup="true">Landlord database${CHEVRON_ICON}</a>
            <ul class="nav-dropdown__menu">
              <li><a class="nav-dropdown__all" href="${hubHref}">All regions and dates</a></li>
${items}
            </ul>
          </div>`;
}

function renderGuidesDropdown(guidesHref, guidesCurrentAttr) {
  const items = GUIDES.map(
    (guide) =>
      `              <li><a href="${esc(guidesHref)}${esc(guide.slug)}/">${esc(guide.menuLabel)}</a></li>`
  ).join("\n");
  return `          <div class="nav-dropdown">
            <a class="nav-link nav-dropdown__toggle" href="${guidesHref}"${guidesCurrentAttr} aria-haspopup="true">Guides${CHEVRON_ICON}</a>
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
    guidesCurrent,
    ogType = "website",
    content,
    jsonLd
  } = options;

  const guidesCurrentAttr = guidesCurrent ? ' aria-current="page"' : "";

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
  <meta property="og:type" content="${ogType}">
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
${renderRegionsDropdown(hubHref)}
          <a class="nav-link" href="${form4aHref}">Form 4A calculator</a>
          <a class="nav-link" href="${mtdHref}">MTD check</a>
${renderGuidesDropdown(guidesHref, guidesCurrentAttr)}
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
          <a href="${hubHref}">Landlord database</a>
          <a href="${form4aHref}">Form 4A calculator</a>
          <a href="${mtdHref}">MTD check</a>
          <a href="${guidesHref}"${guidesCurrentAttr}>Guides</a>
          <a href="${privacyHref}">Privacy policy</a>
        </nav>
      </div>
    </footer>

  </div>
</body>
</html>
`;
}

/* --------------------------------------------------------------------------
   Shared JSON-LD
   -------------------------------------------------------------------------- */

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

function articleLd(guide, canonical) {
  return {
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical
    },
    datePublished: GUIDES_LAST_CHECKED_ISO,
    dateModified: GUIDES_LAST_CHECKED_ISO,
    inLanguage: "en-GB",
    articleSection: guide.category,
    author: {
      "@type": "Organization",
      name: "SimplifyLet",
      url: `${SITE_ORIGIN}/`
    },
    publisher: {
      "@type": "Organization",
      name: "SimplifyLet",
      url: `${SITE_ORIGIN}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/assets/simplifylet-logo.svg`
      }
    }
  };
}

/* --------------------------------------------------------------------------
   Guide page
   -------------------------------------------------------------------------- */

function renderBlocks(blocks, assetBase) {
  return blocks
    .map((block) => {
      if (block.type === "h3") {
        return `            <h3>${esc(block.text)}</h3>`;
      }
      if (block.type === "p") {
        return `            <p>${renderInline(block.text, assetBase)}</p>`;
      }
      if (block.type === "ul") {
        const items = (block.items || [])
          .map((item) => `              <li>${renderInline(item, assetBase)}</li>`)
          .join("\n");
        return `            <ul class="guide-list">
${items}
            </ul>`;
      }
      if (block.type === "ol") {
        const items = (block.items || [])
          .map((item) => `              <li>${renderInline(item, assetBase)}</li>`)
          .join("\n");
        return `            <ol class="guide-steps">
${items}
            </ol>`;
      }
      if (block.type === "callout") {
        const title = block.title
          ? `\n              <h3>${renderInline(block.title, assetBase)}</h3>`
          : "";
        const text = block.text
          ? `\n              <p>${renderInline(block.text, assetBase)}</p>`
          : "";
        const items = (block.items || []).length
          ? `\n              <ul class="guide-list">\n${block.items
              .map((item) => `                <li>${renderInline(item, assetBase)}</li>`)
              .join("\n")}\n              </ul>`
          : "";
        return `            <aside class="guide-callout">${title}${text}${items}
            </aside>`;
      }
      if (block.type === "certReminder") {
        const order =
          block.defaultType === "EICR"
            ? [
                ["EICR", "Electrical Safety (EICR — 5 years)"],
                ["CP12", "Gas Safety (CP12 — 1 year)"]
              ]
            : [
                ["CP12", "Gas Safety (CP12 — 1 year)"],
                ["EICR", "Electrical Safety (EICR — 5 years)"]
              ];
        const options = order
          .map(([value, label]) => `                  <option value="${value}">${esc(label)}</option>`)
          .join("\n");
        return `            <section class="cert-reminder" aria-label="Certificate renewal reminder generator">
              <p class="cert-reminder__intro">Download a calendar reminder set <strong>2 months before your expiry date</strong> so you can book an engineer early and keep your renewal anniversary date. Nothing is saved or sent to our servers.</p>
              <div class="cert-reminder__grid">
                <div class="cert-reminder__field">
                  <label for="cert-type">Certificate type</label>
                  <select id="cert-type">
${options}
                  </select>
                </div>
                <div class="cert-reminder__field">
                  <label for="cert-date">Last inspection date</label>
                  <input type="date" id="cert-date">
                </div>
                <div class="cert-reminder__field">
                  <label for="prop-label">Property nickname (optional)</label>
                  <input type="text" id="prop-label" placeholder="e.g. 14 Oak Road">
                </div>
              </div>
              <button type="button" id="download-ics-btn" class="cert-reminder__button">Download Calendar Reminder (.ics)</button>
              <p id="reminder-feedback" aria-live="polite" class="cert-reminder__feedback"></p>
              <script src="${assetBase}assets/certificate-reminder.js" defer></script>
            </section>`;
      }
      if (block.type === "checklist") {
        const items = (block.items || [])
          .map(
            (item) =>
              `              <li>${CHECK_ICON}<span>${renderInline(item, assetBase)}</span></li>`
          )
          .join("\n");
        return `            <ul class="guide-checklist">
${items}
            </ul>`;
      }
      if (block.type === "table") {
        const caption = block.caption
          ? `\n                <caption class="visually-hidden">${esc(block.caption)}</caption>`
          : "";
        const headers = (block.headers || [])
          .map((header) => `                    <th scope="col">${esc(header)}</th>`)
          .join("\n");
        const rows = (block.rows || [])
          .map((row) => {
            const cells = row
              .map((cell, index) =>
                index === 0
                  ? `<th scope="row">${renderInline(cell, assetBase)}</th>`
                  : `<td>${renderInline(cell, assetBase)}</td>`
              )
              .join("");
            return `                  <tr>${cells}</tr>`;
          })
          .join("\n");
        return `            <div class="guide-table-wrap">
              <table class="guide-table">${caption}
                <thead>
                  <tr>
${headers}
                  </tr>
                </thead>
                <tbody>
${rows}
                </tbody>
              </table>
            </div>`;
      }
      return "";
    })
    .join("\n");
}

function renderGuideCta(assetBase) {
  return `        <section class="ldb-cta guide-cta" aria-labelledby="guide-cta-title">
          <div class="ldb-cta__copy">
            <h2 class="ldb-cta__title" id="guide-cta-title">Get the free registration checklist and key dates tracker</h2>
            <p class="ldb-cta__text">One email with the Renters’ Rights Act registration checklist and a key dates tracker attached, so your certificates and landlord database deadlines sit in one place. Unsubscribe any time.</p>
          </div>
          <a class="btn btn--primary ldb-cta__button" href="${assetBase}index.html#signup">Get the free checklist</a>
        </section>`;
}

function renderNextRegion(assetBase, idPrefix) {
  const titleId = `${idPrefix}-next-region-title`;
  return `        <section class="ldb-next-up" aria-labelledby="${titleId}">
          <p class="ldb-next-up__eyebrow">Next landlord database deadline</p>
          <h2 class="ldb-next-up__title" id="${titleId}">East of England landlord registration opens 15 January 2027</h2>
          <p class="ldb-next-up__text">Landlords with occupied rental properties in Bedfordshire, Cambridgeshire, Essex, Hertfordshire, Norfolk and Suffolk have until <strong>14 April 2027</strong> to register on the £65-per-property national database. <a href="${rewriteHref("/landlord-database/east-of-england/", assetBase)}">Read the East of England registration guide</a> or <a href="${rewriteHref("/landlord-database/", assetBase)}">see all nine regional dates</a>.</p>
        </section>`;
}

function renderRelatedGuides(currentSlug, assetBase) {
  const others = GUIDES.filter((guide) => guide.slug !== currentSlug);
  const cards = others
    .map(
      (guide) => `            <li>
              <a class="guide-card guide-card--compact" href="${rewriteHref(`/guides/${guide.slug}/`, assetBase)}">
                <span class="guide-card__tag">${esc(guide.category)}</span>
                <span class="guide-card__title">${esc(guide.title)}</span>
                <span class="guide-card__meta">${esc(guide.readingTime)} · ${esc(GUIDES_LAST_CHECKED_LABEL)}</span>
              </a>
            </li>`
    )
    .join("\n");

  return `        <section class="ldb-section guide-related" id="related-guides" aria-labelledby="related-guides-title">
          <h2 id="related-guides-title">Related landlord guides</h2>
          <ul class="guide-grid guide-grid--related">
${cards}
          </ul>
          <p class="guide-related__more"><a href="${rewriteHref("/guides/", assetBase)}">See all landlord guides</a></p>
        </section>`;
}

function renderGuidePage(guide) {
  const base = "../../";
  const canonical = guideUrl(guide.slug);
  const crumbTitle = guide.title;

  const glanceItems = guide.atAGlance
    .map(
      (item) => `            <div class="guide-glance__item">
              <dt>${esc(item.label)}</dt>
              <dd>${esc(item.value)}</dd>
            </div>`
    )
    .join("\n");

  const sectionsHtml = guide.sections
    .map(
      (section) => `        <section class="guide-section" id="${esc(section.id)}" aria-labelledby="${esc(section.id)}-title">
          <h2 id="${esc(section.id)}-title">${esc(section.title)}</h2>
${renderBlocks(section.blocks, base)}
        </section>`
    )
    .join("\n\n");

  const faqsHtml = guide.faqs
    .map(
      (faq) => `            <details class="ldb-faq">
              <summary>${esc(faq.q)}</summary>
              <div class="ldb-faq__answer">
                <p>${esc(faq.a)}</p>
              </div>
            </details>`
    )
    .join("\n");

  const toolTeaserHtml = guide.toolTeaser
    ? `            <aside class="guide-hero__tool">
              <section class="ldb-tool-teaser guide-tool-teaser" aria-labelledby="guide-tool-teaser-title">
                <div class="ldb-tool-teaser__copy">
                  <p class="ldb-tool-teaser__eyebrow">${esc(guide.toolTeaser.eyebrow)}</p>
                  <h2 class="ldb-tool-teaser__title" id="guide-tool-teaser-title">${esc(guide.toolTeaser.title)}</h2>
                  <p class="ldb-tool-teaser__text">${renderInline(guide.toolTeaser.text, base)}</p>
                </div>
                <a class="btn btn--primary ldb-tool-teaser__button" href="${esc(rewriteHref(guide.toolTeaser.href, base))}">${esc(guide.toolTeaser.button)}</a>
              </section>
            </aside>`
    : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleLd(guide, canonical),
      faqPageLd(guide.faqs),
      breadcrumbLd([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Guides", url: guidesHubUrl() },
        { name: crumbTitle, url: canonical }
      ])
    ]
  };

  const content = `      <div class="container ldb-page guide-page">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb__list">
            <li><a href="${base}index.html">Home</a></li>
            <li><a href="../">Guides</a></li>
            <li aria-current="page">${esc(crumbTitle)}</li>
          </ol>
        </nav>

        <article class="guide-article">
          <header class="guide-hero${guide.toolTeaser ? " guide-hero--with-tool" : ""}">
            <div class="guide-hero__main">
              <p class="guide-hero__meta"><span class="guide-tag">${esc(guide.category)}</span><span>${esc(guide.readingTime)}</span><span>${esc(GUIDES_LAST_CHECKED_LABEL)}</span></p>
              <h1 class="guide-hero__title" id="guide-title">${esc(guide.title)}</h1>
              <p class="guide-hero__lead">${esc(guide.intro)}</p>
              <p class="guide-disclaimer">${esc(GUIDES_DISCLAIMER)}</p>
            </div>
${toolTeaserHtml ? toolTeaserHtml + "\n" : ""}          </header>

          <section class="guide-glance" aria-labelledby="glance-title">
            <h2 class="guide-glance__title" id="glance-title">${esc(guide.glanceTitle || "At a glance: key statutory timeframes")}</h2>
            <dl class="guide-glance__grid">
${glanceItems}
            </dl>
          </section>

${renderNextRegion(base, "guide")}

${sectionsHtml}

          <section class="guide-section guide-faqs" id="faqs" aria-labelledby="faqs-title">
            <h2 id="faqs-title">Frequently asked questions</h2>
            <div class="ldb-faqs">
${faqsHtml}
            </div>
          </section>
        </article>

${renderRelatedGuides(guide.slug, base)}

${renderGuideCta(base)}

        <p class="ldb-disclaimer"><strong>SimplifyLet is an independent guide, not GOV.UK, HMRC or any government body.</strong> ${esc(GUIDES_DISCLAIMER)} Rules can change, so confirm the current position on GOV.UK before acting. ${esc(GUIDES_LAST_CHECKED_LABEL)}.</p>
      </div>`;

  return renderDocument({
    title: guide.seoTitle,
    description: guide.description,
    canonical,
    assetBase: base,
    homeHref: `${base}index.html`,
    hubHref: `${base}landlord-database/`,
    mtdHref: `${base}mtd-check.html`,
    form4aHref: `${base}form-4a-calculator/`,
    guidesHref: "../",
    rentersRightsHref: "../renters-rights-act-2026-landlord-guide/",
    taxGuideHref: "../april-2027-landlord-tax-changes/",
    privacyHref: `${base}privacy_policy.html`,
    guidesCurrent: true,
    ogType: "article",
    content,
    jsonLd
  });
}

/* --------------------------------------------------------------------------
   Guides hub page
   -------------------------------------------------------------------------- */

function renderGuidesHubPage() {
  const base = "../";
  const canonical = guidesHubUrl();
  const title =
    "Landlord Guides for England: Renters' Rights Act, April 2027 Tax Changes, Gas, EICR, EPC & Deposits | SimplifyLet";
  const description =
    "Plain-English landlord guides for England: the Renters' Rights Act 2026 catch-up guide, the April 2027 tax changes and tax estimator, gas safety certificates, EICR electrical checks, EPC rules and exemptions, and tenancy deposit protection deadlines.";

  const cards = GUIDES.map(
    (guide) => `            <li>
              <a class="guide-card" href="${guide.slug}/">
                <span class="guide-card__tag">${esc(guide.category)}</span>
                <span class="guide-card__title">${esc(guide.title)}</span>
                <span class="guide-card__summary">${esc(guide.summary)}</span>
                <span class="guide-card__meta">${esc(guide.readingTime)} · ${esc(GUIDES_LAST_CHECKED_LABEL)}</span>
              </a>
            </li>`
  ).join("\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Landlord Guides for England",
        description,
        url: canonical,
        inLanguage: "en-GB",
        isPartOf: {
          "@type": "WebSite",
          name: "SimplifyLet",
          url: `${SITE_ORIGIN}/`
        }
      },
      breadcrumbLd([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Guides", url: canonical }
      ]),
      {
        "@type": "ItemList",
        name: "Landlord guides for England",
        itemListElement: GUIDES.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          url: guideUrl(guide.slug)
        }))
      }
    ]
  };

  const content = `      <div class="container ldb-page guides-hub">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb__list">
            <li><a href="${base}index.html">Home</a></li>
            <li aria-current="page">Guides</li>
          </ol>
        </nav>

        <section class="ldb-hero" aria-labelledby="guides-title">
          <p class="hero__badge">Landlord guides · England</p>
          <h1 class="ldb-hero__title" id="guides-title">Landlord Guides for England</h1>
          <p class="ldb-hero__lead">Plain-English guides to the Renters’ Rights Act 2026, safety certificates, deposits, the April 2027 tax changes and the dates to record on the government’s landlord database — plus free tools including the 2027 landlord tax estimator. Free to read, no signup required.</p>
          <p class="guide-hero__meta"><span>${esc(GUIDES_LAST_CHECKED_LABEL)}</span></p>
          <p class="guide-disclaimer">${esc(GUIDES_DISCLAIMER)}</p>
        </section>

${renderNextRegion(base, "guides-hub")}

        <section class="ldb-section" id="guides-list" aria-labelledby="guides-list-title">
          <h2 id="guides-list-title">Landlord guides</h2>
          <ul class="guide-grid">
${cards}
          </ul>
        </section>

        <section class="ldb-section" id="tools" aria-labelledby="tools-title">
          <h2 id="tools-title">Free landlord tools and registration guides</h2>
          <p class="ldb-section__intro">Use these alongside the guides to prepare for the landlord database rollout and stay on top of your other obligations.</p>
          <ul class="guide-tools">
            <li>
              <a class="guide-tool-card" href="../landlord-database/">
                <span class="guide-tool-card__label">Registration dates by region</span>
                <span class="guide-tool-card__name">Landlord database guides</span>
                <span class="guide-tool-card__text">All 9 English regions, the £65 fee and a free checklist — including East of England (15 January 2027) and East Midlands (15 February 2027).</span>
              </a>
            </li>
            <li>
              <a class="guide-tool-card" href="../form-4a-calculator/">
                <span class="guide-tool-card__label">Free tool</span>
                <span class="guide-tool-card__name">Form 4A calculator</span>
                <span class="guide-tool-card__text">Work out the earliest valid start date for a rent increase under section 13.</span>
              </a>
            </li>
            <li>
              <a class="guide-tool-card" href="../mtd-check.html">
                <span class="guide-tool-card__label">Free tool</span>
                <span class="guide-tool-card__name">MTD check</span>
                <span class="guide-tool-card__text">See whether Making Tax Digital for Income Tax applies to you and when.</span>
              </a>
            </li>
            <li>
              <a class="guide-tool-card" href="../landlord-tax-estimator.html">
                <span class="guide-tool-card__label">Free tool</span>
                <span class="guide-tool-card__name">2027 landlord tax estimator</span>
                <span class="guide-tool-card__text">Compare your 2026/27 and 2027/28 property tax, Section 24 credit and real cash profit.</span>
              </a>
            </li>
          </ul>
        </section>

${renderGuideCta(base)}

        <p class="ldb-disclaimer"><strong>SimplifyLet is an independent guide, not GOV.UK, HMRC or any government body.</strong> ${esc(GUIDES_DISCLAIMER)} Rules can change, so confirm the current position on GOV.UK before acting. ${esc(GUIDES_LAST_CHECKED_LABEL)}.</p>
      </div>`;

  return renderDocument({
    title,
    description,
    canonical,
    assetBase: base,
    homeHref: `${base}index.html`,
    hubHref: `${base}landlord-database/`,
    mtdHref: `${base}mtd-check.html`,
    form4aHref: `${base}form-4a-calculator/`,
    guidesHref: "./",
    rentersRightsHref: "renters-rights-act-2026-landlord-guide/",
    taxGuideHref: "april-2027-landlord-tax-changes/",
    privacyHref: `${base}privacy_policy.html`,
    guidesCurrent: true,
    content,
    jsonLd
  });
}

/* --------------------------------------------------------------------------
   Build
   -------------------------------------------------------------------------- */

/**
 * Compute all generated guide files as { absolutePath: content }.
 * @returns {Promise<Map<string, string>>}
 */
export async function buildGuideOutputs() {
  /** @type {Map<string, string>} */
  const outputs = new Map();

  outputs.set(path.join(GUIDES_DIR, "index.html"), renderGuidesHubPage());
  for (const guide of GUIDES) {
    outputs.set(
      path.join(GUIDES_DIR, guide.slug, "index.html"),
      renderGuidePage(guide)
    );
  }

  return outputs;
}

async function run() {
  const checkOnly = process.argv.includes("--check");
  const outputs = await buildGuideOutputs();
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
        "Guides output is out of date. Run `node scripts/build-guides.mjs`."
      );
      for (const file of stale) console.error(`  ${file}`);
      process.exitCode = 1;
    } else {
      console.log(`Guides output is up to date (${outputs.size} files).`);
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
