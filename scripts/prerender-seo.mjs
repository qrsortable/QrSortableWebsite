import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const distIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(distIndexPath)) {
  console.error('prerender-seo: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const builtHtml = fs.readFileSync(distIndexPath, 'utf8');

// Extract Vite-emitted module script and stylesheet tags from dist/index.html
const assetTags = [
  ...(builtHtml.match(/<script\s+type="module"[^>]*><\/script>/g) || []),
  ...(builtHtml.match(/<link\s+rel="modulepreload"[^>]*>/g) || []),
  ...(builtHtml.match(/<link\s+rel="stylesheet"[^>]*>/g) || [])
].join('\n    ');

const BRAND_LOGO = 'https://www.qrsortable.com/images/qrsortable-logo-512.png';
const BRAND_PRODUCT_IMAGE = 'https://www.qrsortable.com/images/qrsortable_product.png';
const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'QrSortable',
  url: 'https://www.qrsortable.com/',
  email: 'info@qrsortable.com',
  logo: {
    '@type': 'ImageObject',
    url: BRAND_LOGO,
    width: 512,
    height: 512
  },
  image: [
    BRAND_PRODUCT_IMAGE,
    'https://www.qrsortable.com/images/qr_storage_labels_longevity_hero.jpg',
    'https://www.qrsortable.com/images/feature_codegenerated.png'
  ],
  sameAs: [
    'https://x.com/QrSortable',
    'https://www.facebook.com/share/14iQCiz7hCH/',
    'https://www.instagram.com/QRSORTABLE/',
    'https://www.youtube.com/@QrSortable',
    'https://www.linkedin.com/company/135935143/admin/dashboard/'
  ]
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildPageHtml({
  routePath,
  title,
  description,
  keywords,
  ogType = 'website',
  ogImage = BRAND_PRODUCT_IMAGE,
  extraHead = '',
  schemas = [],
  bodyHtml
}) {
  const pageUrl = `https://www.qrsortable.com${routePath}`;
  const allSchemas = schemas.some((s) => s['@type'] === 'Organization')
    ? schemas
    : [ORGANIZATION_SCHEMA, ...schemas];
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="theme-color" content="#1a1a1a" />
    <meta name="application-name" content="QrSortable" />
    <meta name="apple-mobile-web-app-title" content="QrSortable" />
    <link rel="icon" href="/favicon.ico" sizes="48x48 32x32 16x16" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : ''}
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="en" href="${pageUrl}" />
    <link rel="alternate" hreflang="de" href="${pageUrl}?lang=de" />
    <link rel="alternate" hreflang="fr" href="${pageUrl}?lang=fr" />
    <link rel="alternate" hreflang="es" href="${pageUrl}?lang=es" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <link rel="alternate" type="text/plain" title="LLMs.txt" href="https://www.qrsortable.com/llms.txt" />
    <link rel="alternate" type="text/plain" title="LLMs Full Text" href="https://www.qrsortable.com/llms-full.txt" />
    ${extraHead}

    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="QrSortable" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:image" content="${ogImage}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />

    ${allSchemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n    ')}

    ${assetTags}
  </head>
  <body class="bg-white text-gray-900 antialiased">
    <div id="root">
      ${bodyHtml}
    </div>
  </body>
</html>
`;
}

function writePrerenderFile(relFilePath, html) {
  const fullPath = path.join(distDir, relFilePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
  console.log(`prerender-seo: generated dist/${relFilePath}`);
}

// 1. Article: Know What's Inside Every Box Before Opening It
const boxArticleUrl = 'https://www.qrsortable.com/articles/know-whats-inside-every-box-before-opening-it';
const boxArticleImg = 'https://www.qrsortable.com/images/qr_box_scanner_illustration.png';
const boxArticleDesc =
  'Eight professionals from events, warehousing, fulfillment and healthcare share how box-level visibility cuts picking time by 25%, receiving time by 77% and removes costly guesswork.';

writePrerenderFile(
  'articles/know-whats-inside-every-box-before-opening-it.html',
  buildPageHtml({
    routePath: '/articles/know-whats-inside-every-box-before-opening-it',
    title: 'Know What’s Inside Every Box Before Opening It: What 8 Experts Say | QrSortable',
    description: boxArticleDesc,
    keywords: 'inventory visibility, box labeling, QR code inventory, warehouse picking time, QR storage labels, box content tracker, QrSortable',
    ogType: 'article',
    ogImage: boxArticleImg,
    extraHead: `<link rel="alternate" type="text/markdown" title="AI & Markdown Version" href="https://www.qrsortable.com/articles/know-whats-inside-every-box-before-opening-it.md" />`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'QrSortable', item: 'https://www.qrsortable.com/' },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.qrsortable.com/articles' },
          { '@type': 'ListItem', position: 3, name: 'Know What’s Inside Every Box Before Opening It: What 8 Experts Say', item: boxArticleUrl }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Know What’s Inside Every Box Before Opening It: What 8 Experts Say',
        description: boxArticleDesc,
        image: [boxArticleImg],
        datePublished: '2026-11-17',
        dateModified: '2026-11-17',
        inLanguage: 'en',
        mainEntityOfPage: { '@type': 'WebPage', '@id': boxArticleUrl },
        author: { '@type': 'Organization', name: 'QrSortable', url: 'https://www.qrsortable.com' },
        publisher: {
          '@type': 'Organization',
          name: 'QrSortable',
          url: 'https://www.qrsortable.com',
          logo: { '@type': 'ImageObject', url: BRAND_LOGO }
        },
        about: ['inventory labeling', 'QR code inventory', 'warehouse efficiency', 'box visibility'],
        citation: [
          'https://arxiv.org/pdf/2002.00167',
          'https://www.zebra.com/content/dam/zebra_dam/en/white-paper/retail-white-paper-inventory-visibility-retail-touchpoints-en-us.pdf'
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#article-headline', '#article-lead', '#numbers', '#theme']
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much time can box labeling save?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Experts here reported a 25% cut in average pick time, a 77% drop in weekly receiving time (47 hours to 11), and at least 50% faster item finding with a searchable box system.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should a box label include?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A short code, the contents, and where the box belongs. A QR code can add photos, notes and live inventory details without cluttering the label.'
            }
          }
        ]
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <nav aria-label="Breadcrumb" style="margin-bottom: 1.5rem; font-size: 0.9rem;">
        <a href="https://www.qrsortable.com/">QrSortable</a> / <a href="https://www.qrsortable.com/articles">Articles</a>
      </nav>
      <article>
        <h1 id="article-headline">Know What’s Inside Every Box Before Opening It: What 8 Experts Say</h1>
        <p id="article-lead">Opening a box takes seconds. Searching, verifying, moving things around and fixing mistakes takes hours. We asked professionals across events, warehousing, fulfillment, healthcare and startups how much time clear box-level visibility saves.</p>
        <section id="numbers">
          <h2>Key Results Reported</h2>
          <ul>
            <li><strong>25%</strong> shorter average pick time (EV Cable Hub)</li>
            <li><strong>77%</strong> less weekly receiving time (47h to 11h, Fulfill.com client)</li>
            <li><strong>50%+</strong> faster item finding (Cliprise)</li>
          </ul>
        </section>
      </article>
    </main>`
  })
);

// 2. Feature: Instant PDF Label Sheets (QR & Barcodes) / QR Code Generator for Storage
const labelStudioUrl = 'https://www.qrsortable.com/features/qr-code-generator-storage';
const labelStudioImg = 'https://www.qrsortable.com/images/feature_codegenerated.png';
const labelStudioTitle = 'Instant PDF Label Sheets (QR & Barcodes) – Printable A4 & A5 | QrSortable';
const labelStudioDesc =
  'Create Instant PDF Label Sheets (QR & Barcodes) in A4 (€3 · 12 labels) or A5 (€2 · 6 labels). Custom Hex QR colors, Code-128 barcodes, box tags & €0 shipping with auto-download.';
const digitalPdfShipping = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0.00', currency: 'EUR' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' }
  }
};

writePrerenderFile(
  'features/qr-code-generator-storage.html',
  buildPageHtml({
    routePath: '/features/qr-code-generator-storage',
    title: labelStudioTitle,
    description: labelStudioDesc,
    keywords:
      'Instant PDF Label Sheets, printable QR code labels PDF, Code-128 barcode label sheet, A4 A5 sticker sheet generator, storage box QR labels, moving box printable labels, QrSortable',
    ogType: 'product',
    ogImage: labelStudioImg,
    extraHead: `<link rel="alternate" type="text/markdown" title="AI & Markdown Version" href="https://www.qrsortable.com/features/qr-code-generator-storage.md" />
    <meta property="og:locale:alternate" content="de_DE" />
    <meta property="og:locale:alternate" content="fr_FR" />
    <meta property="og:locale:alternate" content="es_ES" />`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'QrSortable', item: 'https://www.qrsortable.com/' },
          { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://www.qrsortable.com/#features' },
          { '@type': 'ListItem', position: 3, name: 'Instant PDF Label Sheets (QR & Barcodes)', item: labelStudioUrl }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: labelStudioTitle,
        description: labelStudioDesc,
        url: labelStudioUrl,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'QrSortable', url: 'https://www.qrsortable.com/' },
        mainEntity: { '@id': `${labelStudioUrl}#product` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#studio-hero-title', '#studio-summary', '#studio-specs', '#faq-section']
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'QrSortable Label Studio',
        url: labelStudioUrl,
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'ProductivityApplication',
        description: labelStudioDesc,
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '2.00',
          highPrice: '15.00',
          priceCurrency: 'EUR'
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${labelStudioUrl}#product`,
        name: 'Instant PDF Label Sheets (QR & Barcodes)',
        sku: 'QRS-PDF-LABELS',
        category: 'Office Supplies > Labels & Tags > Printable Label Sheets',
        description: labelStudioDesc,
        image: labelStudioImg,
        url: labelStudioUrl,
        brand: { '@type': 'Brand', name: 'QrSortable' },
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '2.00',
          highPrice: '15.00',
          priceCurrency: 'EUR',
          offerCount: '2',
          availability: 'https://schema.org/InStock',
          url: `${labelStudioUrl}#generator-studio`,
          offers: [
            {
              '@type': 'Offer',
              name: 'A5 PDF Label Sheet (6 labels/page)',
              sku: 'QRS-PDF-A5',
              price: '2.00',
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              url: `${labelStudioUrl}?format=A5#generator-studio`,
              shippingDetails: digitalPdfShipping
            },
            {
              '@type': 'Offer',
              name: 'A4 PDF Label Sheet (12 labels/page)',
              sku: 'QRS-PDF-A4',
              price: '3.00',
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              url: `${labelStudioUrl}?format=A4#generator-studio`,
              shippingDetails: digitalPdfShipping
            }
          ]
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How QrSortable’s QR Code Generator Works',
        description: labelStudioDesc,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Choose QR Code or Barcode (Web or App)',
            text: 'Use the Interactive Label Studio on the web or open Home → Generator in the QrSortable app to select color-customizable QR Codes or crisp black Code-128 Barcodes.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Customize Format, Pages, Color & Tag',
            text: 'Pick A4 (12 labels/page, 3 × 4 grid) or A5 (6 labels/page, 2 × 3 grid), select 1 to 5 pages, optionally add a Tag Name and custom Hex QR color, and toggle subtle cut guides.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Unlock & Download Your Print-Ready PDF',
            text: 'Complete fast Mollie checkout (€0.00 shipping, no delivery address needed) to unlock unique encrypted codes and auto-download your print-ready PDF.'
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Print, Apply, and Scan',
            text: 'Print at 100% Actual Size on adhesive sheets or plain paper, apply to clean flat surfaces, and scan with QrSortable to attach items, photos, remarks, and locations.'
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Re-Download Anytime (Web or App)',
            text: 'Reprint anytime from Unlocked Printable PDF Orders in your browser or Menu → Orders → Download in the QrSortable mobile app.'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I generate QR codes from both the website and the mobile app?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Design, preview, pay, and download print-ready A4 or A5 PDF sheets directly in the Interactive Label Studio on this page or via Home → Generator inside the QrSortable iOS/Android app.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I print QR code labels myself on A4 or A5 paper?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Choose A4 (12 labels/page, 3 × 4 grid, 70 × 67.7 mm) for €3/page or A5 (6 labels/page, 2 × 3 grid, 74 × 66.3 mm) for €2/page, up to 5 pages per order, and print at 100% Actual Size.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I generate barcodes as well as custom-colored QR codes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Both the web studio and mobile app support custom Hex QR Codes (#RRGGBB) for room color-coding and high-contrast black Code-128 Barcodes (#000000).'
            }
          },
          {
            '@type': 'Question',
            name: 'Are the generated labels secure and compatible with QrSortable?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Live previews show a non-scannable watermarked sample, while paid sheets unlock unique encrypted QrSortable codes that link directly to your digital box inventory.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I re-download my generated PDF later?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Unlocked web orders stay saved on your browser under Unlocked Printable PDF Orders (with Open/Print PDF and cut-guide toggles), and app orders remain available under Menu → Orders → Download.'
            }
          }
        ]
      }
    ],
    bodyHtml: `<main style="max-width: 860px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <nav aria-label="Breadcrumb" style="margin-bottom: 1.5rem; font-size: 0.9rem;">
        <a href="https://www.qrsortable.com/">Home</a> / <a href="https://www.qrsortable.com/#features">Features</a> / <span>Instant PDF Label Sheets (QR &amp; Barcodes)</span>
      </nav>
      <h1 id="studio-hero-title">Instant PDF Label Sheets (QR &amp; Barcodes): QR Code Generator for Storage</h1>
      <p id="studio-summary">Design and download encrypted A4 (12 labels, €3) or A5 (6 labels, €2) PDF label sheets online in our Interactive Label Studio or inside the QrSortable app. Print at home with €0 shipping and link every box to your searchable digital inventory.</p>

      <section id="studio-specs" style="margin: 2rem 0;">
        <h2>Instant PDF Label Sheets — Specifications at a Glance</h2>
        <ul>
          <li><strong>A4 Sheet Format (SKU: QRS-PDF-A4):</strong> 12 labels / page (3 × 4 grid · 70 × 67.7 mm) · €3.00 / page</li>
          <li><strong>A5 Sheet Format (SKU: QRS-PDF-A5):</strong> 6 labels / page (2 × 3 grid · 74 × 66.3 mm) · €2.00 / page</li>
          <li><strong>Supported Codes:</strong> Custom Hex QR Codes (#RRGGBB, ECC Q) &amp; Black Code-128 Barcodes (#000000)</li>
          <li><strong>Delivery &amp; Printing:</strong> €0.00 shipping · Instant PDF auto-download · Print at 100% Actual Size</li>
          <li><strong>Pages per Order:</strong> 1 to 5 pages (up to 60 A4 labels or 30 A5 labels) with optional Tag Name &amp; subtle cut guides</li>
        </ul>
      </section>

      <section style="margin: 2rem 0;">
        <h2>How QrSortable’s QR Code Generator Works</h2>
        <ol>
          <li><strong>Choose QR Code or Barcode (Web or App):</strong> Open the Interactive Label Studio on the web or go to Home → Generator inside the QrSortable app.</li>
          <li><strong>Customize Format, Pages, Color &amp; Tag:</strong> Pick A4 or A5, select 1–5 pages, choose a QR Hex color or Code-128 barcode, and add an optional box tag.</li>
          <li><strong>Unlock &amp; Download Your Print-Ready PDF:</strong> Pay securely via Mollie (€0.00 digital shipping) and auto-download your unique encrypted label PDF.</li>
          <li><strong>Print, Apply, and Scan:</strong> Print at 100% Actual Size, stick onto clean flat containers, and scan with QrSortable to log items, photos, remarks, and locations.</li>
          <li><strong>Re-Download Anytime:</strong> Access Unlocked Printable PDF Orders on the web or Menu → Orders → Download in the mobile app.</li>
        </ol>
      </section>

      <section style="margin: 2rem 0;">
        <h2>Printable PDF Labels vs. Pre-Printed Adhesive Label Packs</h2>
        <table>
          <thead>
            <tr><th>Feature</th><th>Instant PDF Label Sheets</th><th>Pre-Printed Adhesive Packs</th></tr>
          </thead>
          <tbody>
            <tr><td>Fulfillment</td><td>Instant PDF download (€0 shipping)</td><td>Pre-printed packs shipped to your door</td></tr>
            <tr><td>Pricing</td><td>€2/page (A5, 6 codes) · €3/page (A4, 12 codes)</td><td>€14.99 (48 labels) · €29.99 (100 labels)</td></tr>
            <tr><td>Customization</td><td>Custom Hex QR color, box Tag Name, cut guides</td><td>Pre-printed color-coded or black adhesive sets</td></tr>
            <tr><td>Best For</td><td>Same-day moving prep, home, office &amp; reprints</td><td>Dry indoor boxes, closets, storage rooms &amp; moving (not water-resistant)</td></tr>
          </tbody>
        </table>
      </section>

      <section id="faq-section" style="margin: 2rem 0;">
        <h2>Frequently Asked Questions</h2>
        <dl>
          <dt><strong>Can I generate QR codes from both the website and the mobile app?</strong></dt>
          <dd>Yes. Design, preview, pay, and download directly in the Interactive Label Studio or via Home → Generator inside the iOS and Android app.</dd>
          <dt><strong>Can I print QR code labels myself on A4 or A5 paper?</strong></dt>
          <dd>Yes. Choose A4 (12/page) or A5 (6/page), up to 5 pages per order, and print at 100% Actual Size on sticker sheets or plain paper.</dd>
          <dt><strong>Can I re-download my generated PDF later?</strong></dt>
          <dd>Yes. Re-download anytime from Unlocked Printable PDF Orders in your browser or Menu → Orders → Download in the mobile app.</dd>
        </dl>
      </section>

      <p><a href="https://www.qrsortable.com/">Home</a> · <a href="https://www.qrsortable.com/#products">Shop All Packs</a> · <a href="https://www.qrsortable.com/get-the-app">Get the App</a> · <a href="https://www.qrsortable.com/features/qr-code-generator-storage.md">Markdown Version</a></p>
    </main>`
  })
);

// 3. Product Detail Pages
const productPrerenders = [
  {
    slug: 'starter-pack',
    name: 'Standard Pack (48 Barcode Labels)',
    price: '14.99',
    image: 'https://lh3.googleusercontent.com/d/15PXsmikKti6F-BT7tfpcVlx7bqA0qfnE',
    desc: 'Keep home, storage, or moving items organized with ease. 48 unique black adhesive Code-128 barcode labels (for dry indoor use, not water-resistant) linked to the QrSortable app.'
  },
  {
    slug: 'pro-pack',
    name: 'Standard Pack (48 QR Labels)',
    price: '14.99',
    image: 'https://lh3.googleusercontent.com/d/1KMkk7zFMkMXXF40zllqPNOZASgT39GRd',
    desc: 'A multi-purpose organization kit for home, storage, or moving. 48 unique color-coded adhesive QR storage labels (for dry indoor use, not water-resistant).'
  },
  {
    slug: 'business-pack',
    name: 'Large Pack (100 QR Labels)',
    price: '29.99',
    image: 'https://lh3.googleusercontent.com/d/12dbFsmeQOr3HmTM4CZB375zZv2JxXVSW',
    desc: 'Ideal for small businesses, large estates, or dry indoor storage. 100 heavy-duty adhesive QR labels (not water-resistant).'
  }
];

for (const prod of productPrerenders) {
  writePrerenderFile(
    `product/${prod.slug}.html`,
    buildPageHtml({
      routePath: `/product/${prod.slug}`,
      title: `${prod.name} - QrSortable`,
      description: prod.desc,
      ogType: 'product',
      ogImage: prod.image,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: prod.name,
          description: prod.desc,
          image: prod.image,
          brand: { '@type': 'Brand', name: 'QrSortable' },
          offers: {
            '@type': 'Offer',
            price: prod.price,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock'
          }
        }
      ],
      bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
        <h1>${escapeHtml(prod.name)} — €${prod.price}</h1>
        <p>${escapeHtml(prod.desc)}</p>
        <p><a href="https://www.qrsortable.com/">Browse All QrSortable Products</a></p>
      </main>`
    })
  );
}

// 4. Smart QR Code Labels Guide & Key Top-Level Pages
writePrerenderFile(
  'articles/smart-qr-code-labels-for-storage-bins.html',
  buildPageHtml({
    routePath: '/articles/smart-qr-code-labels-for-storage-bins',
    title: 'Smart QR Code Labels for Storage Bins: Scan, Search, and Organize Every Box | QrSortable',
    description: 'Learn how smart QR code labels for storage bins help you track box contents with photos, search across rooms, and avoid opening sealed containers.',
    ogType: 'article',
    ogImage: 'https://www.qrsortable.com/images/qr_storage_header.png',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'Smart QR Code Labels for Storage Bins: Scan, Search, and Organize Every Box',
        image: ['https://www.qrsortable.com/images/qr_storage_header.png'],
        datePublished: '2026-07-23',
        dateModified: '2026-07-23',
        author: [{ '@type': 'Organization', name: 'QrSortable', url: 'https://www.qrsortable.com' }],
        publisher: {
          '@type': 'Organization',
          name: 'QrSortable',
          logo: { '@type': 'ImageObject', url: BRAND_LOGO }
        }
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>Smart QR Code Labels for Storage Bins: Scan, Search, and Organize Every Box</h1>
      <p>Learn how dynamic smart QR storage labels link plastic bins and cardboard boxes to searchable digital item lists and high-res photos.</p>
    </main>`
  })
);

const detailArticlePrerenders = [
  {
    slug: 'benefits-of-qr-labels-for-home-organization',
    title: 'The Modern Way to Organize: Why QR Codes are the Ultimate Home Storage Hack',
    desc: 'Tired of digging through endless boxes? Learn how smart QR labels bring digital clarity to your home storage.',
    image: 'https://www.qrsortable.com/images/qr_storage_benefits1.png',
    date: '2026-05-10',
    author: 'Sarah Jenkins, Organization Consultant',
    summary: 'Using QR code storage labels like QrSortable allows you to virtually peek inside moving boxes, attic storage, and kitchen pantries with instant identification, searchable inventory, and photo documentation.'
  },
  {
    slug: 'the-ultimate-guide-to-stress-free-moving',
    title: 'Moving House? This Simple Tech Hack Will Save Your Sanity',
    desc: 'From packing to priority unpacking, here is how professional movers use QR technology to eliminate stress.',
    image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&q=80&w=800',
    date: '2026-05-15',
    author: 'David Miller, Moving Logistics Specialist',
    summary: 'Assign color-coded QrSortable QR labels by destination room, log items and photos as you pack, and unpack without opening twenty boxes just to find essentials.'
  },
  {
    slug: 'small-business-inventory-management-qr-codes',
    title: 'Why Small Businesses are Ditching Spreadsheets for QR Inventory Systems',
    desc: 'Stop losing track of stock. Discover how affordable QR labels provide enterprise-level inventory control for small teams.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    date: '2026-06-01',
    author: 'Michael Chen, E-commerce Logistics Expert',
    summary: 'QrSortable helps boutiques, e-commerce startups, and service teams gain real-time stock visibility, track assets, streamline reordering, and collaborate without spreadsheets.'
  },
  {
    slug: 'the-ultimate-guide-to-qr-code-storage-labels',
    title: 'The Ultimate Guide to QR Code Storage Labels: How to Build a Smart Home Inventory System',
    desc: 'Stop losing your belongings in unlabeled boxes. Discover how smart QR code storage labels and QRSortable transform home organization, moving, and inventory tracking.',
    image: 'https://www.qrsortable.com/images/qrsortable_product.png',
    date: '2026-07-07',
    author: 'Alex Rivera, Smart Home & Logistics Expert',
    summary: 'A step-by-step guide to choosing storage containers, applying durable QR labels, scanning to log items and photos, and locating stored belongings in seconds across home, garage, moving, and small business workflows.'
  }
];

for (const art of detailArticlePrerenders) {
  const artUrl = `https://www.qrsortable.com/articles/${art.slug}`;
  writePrerenderFile(
    `articles/${art.slug}.html`,
    buildPageHtml({
      routePath: `/articles/${art.slug}`,
      title: `${art.title} | QrSortable`,
      description: art.desc,
      ogType: 'article',
      ogImage: art.image,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.qrsortable.com' },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.qrsortable.com/articles' },
            { '@type': 'ListItem', position: 3, name: art.title, item: artUrl }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: art.title,
          image: [art.image],
          datePublished: art.date,
          author: [{ '@type': 'Person', name: art.author }],
          publisher: {
            '@type': 'Organization',
            name: 'QrSortable',
            logo: { '@type': 'ImageObject', url: BRAND_LOGO }
          },
          description: art.desc
        }
      ],
      bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.5rem; font-size: 0.9rem;">
          <a href="https://www.qrsortable.com/">Home</a> / <a href="https://www.qrsortable.com/articles">Articles</a>
        </nav>
        <article>
          <h1>${escapeHtml(art.title)}</h1>
          <p>${escapeHtml(art.desc)}</p>
          <p>${escapeHtml(art.summary)}</p>
        </article>
      </main>`
    })
  );
}

writePrerenderFile(
  'articles.html',
  buildPageHtml({
    routePath: '/articles',
    title: 'QrSortable Articles - Smart Organization & Inventory Tips',
    description: 'Practical guides, expert research, and moving tips to organize storage rooms, basements, garages, and small businesses with QR code labels.',
    ogImage: boxArticleImg,
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>QrSortable Articles &amp; Guides</h1>
      <ul>
        <li><a href="https://www.qrsortable.com/articles/how-long-do-qr-storage-labels-last">How Long Do QR Storage Labels Last? Print Sizing, Adhesive Care &amp; Zero Link Rot</a></li>
        <li><a href="https://www.qrsortable.com/articles/know-whats-inside-every-box-before-opening-it">Know What’s Inside Every Box Before Opening It: What 8 Experts Say</a></li>
        <li><a href="https://www.qrsortable.com/articles/smart-qr-code-labels-for-storage-bins">Smart QR Code Labels for Storage Bins</a></li>
        <li><a href="https://www.qrsortable.com/articles/the-ultimate-guide-to-qr-code-storage-labels">The Ultimate Guide to QR Code Storage Labels</a></li>
      </ul>
    </main>`
  })
);

writePrerenderFile(
  'get-the-app.html',
  buildPageHtml({
    routePath: '/get-the-app',
    title: 'Get the App | QrSortable',
    description: 'Download QrSortable for iOS and Android to scan smart QR storage labels, log box contents with photos, and find anything in seconds.',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'QrSortable',
        operatingSystem: 'iOS, Android',
        applicationCategory: 'UtilitiesApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>Download the QrSortable App (iOS &amp; Android)</h1>
      <p>Scan smart QR code and Code-128 barcode labels to manage storage boxes, photos, locations, and remarks in English, German, French, and Spanish.</p>
    </main>`
  })
);

writePrerenderFile(
  'about.html',
  buildPageHtml({
    routePath: '/about',
    title: 'About Us | QrSortable',
    description: 'Simplifying moves and home organization one scan at a time. Discover how QrSortable connects durable labels to mobile inventory software.',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Us - QrSortable',
        url: 'https://www.qrsortable.com/about'
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>About QrSortable</h1>
      <p>QrSortable helps households, movers, and small businesses track every stored item by connecting physical QR labels to searchable mobile records.</p>
    </main>`
  })
);

// 5. Remaining Feature Pages & Core Info Pages
const additionalFeaturePrerenders = [
  {
    slug: 'qr-code-inventory-preview',
    title: 'QR Code Inventory Preview App | See What’s Inside Every Box',
    desc: 'Scan a QR code and preview what is inside your storage boxes, moving boxes, or bins. QrSortable shows item photos, names, remarks, and box details on your phone.',
    image: 'https://www.qrsortable.com/images/feature_inventory_preview.png',
    h1: 'QR Code Inventory Preview: See What’s Inside Every Box',
    summary: 'Scan any QrSortable QR label with your smartphone to inspect item photos, names, remarks, quantities, and box locations without opening taped boxes or sealed bins.'
  },
  {
    slug: 'moving-box-organizer',
    title: 'Moving Box Organizer App | Move Items Between Boxes Easily',
    desc: 'Organize moving boxes with QrSortable. Move items between boxes, update your digital inventory, and track item photos, names, remarks, and box codes from your phone.',
    image: 'https://www.qrsortable.com/images/feature_moving_box.png',
    h1: 'Moving Box Organizer App for Stress-Free Moves',
    summary: 'Pack by room, move items digitally between boxes as plans change, and pinpoint essentials immediately upon arrival using QrSortable moving box labels.'
  },
  {
    slug: 'shared-inventory-management',
    title: 'Shared Inventory Management App | Share Box Inventory Across Devices',
    desc: 'Share your QrSortable inventory with trusted family members or team members. Use MultiuserID sync to view and update shared boxes, items, photos, locations, and storage details across devices.',
    image: 'https://www.qrsortable.com/images/feature_shared_inventory.png',
    h1: 'Shared Inventory Management with MultiuserID Sync',
    summary: 'Collaborate across households and small teams by sharing your box inventory via MultiuserID so everyone can scan, search, and update stored items in real time.'
  },
  {
    slug: 'multilingual-inventory-app',
    title: 'Multilingual Inventory App | Organize Storage in Your Language',
    desc: 'Use QrSortable in English, German, French, or Spanish to organize boxes, storage bins, moving inventory, and shared household items with QR code labels.',
    image: BRAND_PRODUCT_IMAGE,
    h1: 'Multilingual Inventory App (English, German, French & Spanish)',
    summary: 'Switch seamlessly between English, German, French, and Spanish so every family member or teammate can organize boxes and search storage items in their preferred language.'
  },
  {
    slug: 'secure-inventory-tracking',
    title: 'Secure Inventory Tracking App | Private QR Code Storage Records',
    desc: 'Track storage boxes, documents, valuables, and moving inventory with QrSortable. Keep item details in a digital inventory and share access only with trusted users.',
    image: BRAND_PRODUCT_IMAGE,
    h1: 'Secure & Private QR Code Inventory Tracking',
    summary: 'Keep box contents private from outside eyes—only trusted QrSortable app users with your MultiuserID can view photos, notes, and item records behind encrypted codes.'
  },
  {
    slug: 'no-account-needed',
    title: 'No Account Needed Inventory App | Start Organizing with QrSortable',
    desc: 'Use QrSortable without creating an account for regular inventory. Scan QR code labels, create boxes, add items, photos, remarks, and search your storage quickly.',
    image: BRAND_PRODUCT_IMAGE,
    h1: 'No Account Needed — Start Organizing Immediately',
    summary: 'Download QrSortable and begin scanning QR labels, logging box contents, and searching your storage right away without mandatory sign-up walls.'
  },
  {
    slug: 'support-team',
    title: 'Support Team | QrSortable Help for Labels and App Setup',
    desc: 'Need help with QrSortable? Contact the Support Team for QR code label setup, scanning help, PDF downloads, orders, Multi-User Sharing, Moving Mode, and troubleshooting.',
    image: BRAND_PRODUCT_IMAGE,
    h1: 'QrSortable Support Team & Help Center',
    summary: 'Get fast assistance from our team in Rohrbach, Germany for adhesive label orders, printable PDF sheets, Multi-User Sharing, Moving Mode, and app troubleshooting.'
  }
];

for (const feat of additionalFeaturePrerenders) {
  const featUrl = `https://www.qrsortable.com/features/${feat.slug}`;
  writePrerenderFile(
    `features/${feat.slug}.html`,
    buildPageHtml({
      routePath: `/features/${feat.slug}`,
      title: feat.title,
      description: feat.desc,
      ogType: 'article',
      ogImage: feat.image,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.qrsortable.com/' },
            { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://www.qrsortable.com/#features' },
            { '@type': 'ListItem', position: 3, name: feat.h1, item: featUrl }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: feat.title,
          description: feat.desc,
          url: featUrl,
          inLanguage: 'en',
          publisher: {
            '@type': 'Organization',
            name: 'QrSortable',
            url: 'https://www.qrsortable.com',
            logo: { '@type': 'ImageObject', url: BRAND_LOGO, width: 512, height: 512 }
          }
        }
      ],
      bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.5rem; font-size: 0.9rem;">
          <a href="https://www.qrsortable.com/">Home</a> / <a href="https://www.qrsortable.com/#features">Features</a>
        </nav>
        <h1>${escapeHtml(feat.h1)}</h1>
        <p>${escapeHtml(feat.summary)}</p>
        <p><a href="https://www.qrsortable.com/get-the-app">Download QrSortable</a> · <a href="https://www.qrsortable.com/features/qr-code-generator-storage">Instant PDF Label Sheets</a></p>
      </main>`
    })
  );
}

writePrerenderFile(
  'contact.html',
  buildPageHtml({
    routePath: '/contact',
    title: 'Contact Us | QrSortable',
    description: "We're here to help. Reach out to us for support, feedback, or business inquiries.",
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Us | QrSortable',
        url: 'https://www.qrsortable.com/contact',
        publisher: {
          '@type': 'Organization',
          name: 'QrSortable',
          url: 'https://www.qrsortable.com',
          logo: { '@type': 'ImageObject', url: BRAND_LOGO, width: 512, height: 512 },
          email: 'support@qrsortable.com'
        }
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>Contact QrSortable</h1>
      <p>Have questions about QR storage labels, PDF sheets, or bulk orders? Reach our team in Rohrbach, Germany at <a href="mailto:support@qrsortable.com">support@qrsortable.com</a>.</p>
    </main>`
  })
);

writePrerenderFile(
  'privacy.html',
  buildPageHtml({
    routePath: '/privacy',
    title: 'Privacy Policy | QrSortable',
    description: 'We collect information you provide directly to us when you make a purchase, leave feedback, or contact us.',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy | QrSortable',
        url: 'https://www.qrsortable.com/privacy',
        inLanguage: 'en'
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>Privacy Policy</h1>
      <p>QrSortable respects your privacy. Order and support data is used solely to fulfill orders and support your storage inventory tools.</p>
    </main>`
  })
);

writePrerenderFile(
  'terms.html',
  buildPageHtml({
    routePath: '/terms',
    title: 'Terms of Service | QrSortable',
    description: 'By using our website and products, you agree to these terms. Please read them carefully.',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Terms of Service | QrSortable',
        url: 'https://www.qrsortable.com/terms',
        inLanguage: 'en'
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <h1>Terms of Service</h1>
      <p>Read the terms governing use of QrSortable physical label packs, printable PDF label sheets, website, and mobile inventory apps.</p>
    </main>`
  })
);

// 6. Article: How Long Do QR Storage Labels Last?
const longevityArticleUrl = 'https://www.qrsortable.com/articles/how-long-do-qr-storage-labels-last';
const longevityArticleImg = 'https://www.qrsortable.com/images/qr_storage_labels_longevity_hero.jpg';
const longevityArticleTitle = 'How Long Do QR Storage Labels Last? Print Sizing, Adhesive Care & Zero Link Rot';
const longevityArticleDesc =
  'Research-backed guide on QR storage label longevity, print sizing (10:1 rule), adhesive care on plastic bins, and avoiding link rot—no account needed.';
const longevityFaqs = [
  {
    q: 'Are QrSortable physical and printable labels waterproof or water-resistant?',
    a: 'No. QrSortable pre-printed packs and home-printed A4/A5 sticker sheets use adhesive backing designed for clean, dry indoor surfaces, and they are not water-resistant. Keep labeled boxes in dry rooms, or cover dry labels with clear packing tape if condensation or rain is expected.'
  },
  {
    q: 'How small can I print a QR storage label and still scan reliably?',
    a: 'Follow the 10:1 scan distance guideline with an absolute close-up floor of 2 cm × 2 cm (20 mm), plus a blank 4-module white margin around every side. QrSortable A4 (12/page) and A5 (6/page) PDF grids already leave clean white margins around each label cell.'
  },
  {
    q: 'Why do adhesive labels sometimes peel off plastic storage bins?',
    a: 'Plastic tubs made of HDPE or polypropylene have low surface energy and mold residue. Wiping the flat bin wall dry with alcohol first and avoiding curved corners prevents edge lifting.'
  },
  {
    q: 'Do I need to create an account just to organize boxes with QR codes?',
    a: 'No. QrSortable supports starting regular storage inventories without mandatory sign-up walls, so you can scan labels, log photos, and search items immediately.'
  },
  {
    q: 'What happens if a paper label gets scratched or torn?',
    a: 'Error Correction Level Q recovers up to 25% of damaged code modules, and with QrSortable you can re-download unlocked PDF sheets anytime to print a fresh replacement.'
  }
];

writePrerenderFile(
  'articles/how-long-do-qr-storage-labels-last.html',
  buildPageHtml({
    routePath: '/articles/how-long-do-qr-storage-labels-last',
    title: 'How to Make QR Storage Labels Last for Years | QrSortable',
    description: longevityArticleDesc,
    keywords:
      'qr storage, qr code for organization, organization qr code, qr codes for storage bins, qr code storage labels durability, printable qr storage labels',
    ogType: 'article',
    ogImage: longevityArticleImg,
    extraHead: `<link rel="alternate" type="text/markdown" title="AI & Markdown Version" href="https://www.qrsortable.com/articles/how-long-do-qr-storage-labels-last.md" />`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.qrsortable.com/' },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.qrsortable.com/articles' },
          { '@type': 'ListItem', position: 3, name: longevityArticleTitle, item: longevityArticleUrl }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: longevityArticleTitle,
        description: longevityArticleDesc,
        image: [longevityArticleImg],
        datePublished: '2026-12-07',
        dateModified: '2026-12-07',
        inLanguage: 'en',
        mainEntityOfPage: { '@type': 'WebPage', '@id': longevityArticleUrl },
        author: { '@type': 'Organization', name: 'QrSortable', url: 'https://www.qrsortable.com' },
        publisher: {
          '@type': 'Organization',
          name: 'QrSortable',
          url: 'https://www.qrsortable.com',
          logo: { '@type': 'ImageObject', url: BRAND_LOGO, width: 512, height: 512 }
        },
        about: ['QR storage labels', 'QR code for organization', 'adhesive label longevity', 'ISO/IEC 18004 sizing'],
        citation: [
          'https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/',
          'https://www.qrcode.com/en/about/error_correction.html',
          'https://lifeathome.ikea.com/'
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#article-headline', '#article-lead', '#cost', '#materials', '#faq']
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: longevityFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ],
    bodyHtml: `<main style="max-width: 820px; margin: 0 auto; padding: 3rem 1.5rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7;">
      <nav aria-label="Breadcrumb" style="margin-bottom: 1.5rem; font-size: 0.9rem;">
        <a href="https://www.qrsortable.com/">Home</a> / <a href="https://www.qrsortable.com/articles">Articles</a>
      </nav>
      <article>
        <h1 id="article-headline">${escapeHtml(longevityArticleTitle)}</h1>
        <p id="article-lead">Labeling forty storage boxes feels productive—until half of them peel off plastic bins over winter or fail to scan on a high garage shelf. Here is what materials science, QR engineering standards, and digital decay research say about building a QR organization system that still works years from now.</p>
        <section id="cost">
          <h2>1. Why &ldquo;Out of Sight&rdquo; Storage Quietly Costs Days Every Year</h2>
          <p>IKEA Life at Home / Store &amp; Organize research (31,000+ people, 31 markets) found 68% of households maintain a catch-all clutter zone, while the Pixie Lost &amp; Found Survey measured ~60 hours per year spent searching for misplaced items.</p>
        </section>
        <section id="materials">
          <h2>2. Adhesive Care: Strong Adhesive, Not Water-Resistant</h2>
          <p>Both QrSortable pre-printed packs and printable A4/A5 sticker sheets use adhesive backing designed for clean, dry indoor surfaces (not water-resistant). Wipe low-surface-energy HDPE/PP plastic panels clean and dry first, leave a 4-module quiet zone per ISO/IEC 18004, and pair encrypted box IDs with no-account mobile lookup to avoid the 25% web link rot documented by Pew Research Center.</p>
        </section>
        <section id="faq">
          <h2>Frequently Asked Questions</h2>
          ${longevityFaqs.map((item) => `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`).join('')}
        </section>
      </article>
    </main>`
  })
);

// Clean internal AI Studio upload artifacts from production dist/
const distAiStudioDir = path.join(distDir, 'assets', 'aistudio');
if (fs.existsSync(distAiStudioDir)) {
  fs.rmSync(distAiStudioDir, { recursive: true, force: true });
  console.log('prerender-seo: cleaned dist/assets/aistudio from production output');
}



