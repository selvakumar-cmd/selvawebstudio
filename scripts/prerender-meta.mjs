import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const baseHtmlPath = path.join(distDir, "index.html");

if (!fs.existsSync(baseHtmlPath)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");

const ROUTES = [
  {
    route: "about",
    image: "https://selvawebstudio.vercel.app/about-hero.jpg",
    breadcrumbName: "About",
    title: "About Selvakumar S | Selva Web Studio — High-Converting Web & CRM Systems",
    description:
      "Meet Selvakumar S, founder of Selva Web Studio. Independent full-stack web & CRM engineer delivering reliable 48-hour drafts, rapid launches, and transparent, direct-founder pricing.",
    heading: "About Selvakumar S — Selva Web Studio",
    summary:
      "Independent web & CRM engineering studio in Chennai led by Selvakumar S, delivering 48-hour first drafts and transparent, direct-founder pricing."
  },
  {
    route: "services",
    image: "https://selvawebstudio.vercel.app/services-hero.jpg",
    breadcrumbName: "Services",
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Custom React Websites & Admin CRM Systems",
      provider: {
        "@type": "ProfessionalService",
        name: "Selva Web Studio",
        url: "https://selvawebstudio.vercel.app/"
      },
      areaServed: ["Chennai", "India", "Worldwide"],
      serviceType: "Web Development & Custom CRM Engineering"
    },
    title: "High-Converting Web & CRM Services | Selva Web Studio",
    description:
      "Explore high-converting business websites, e-commerce booking sites, custom Admin CRMs, AI assistants, and KPI dashboards with transparent, direct-founder pricing.",
    heading: "Services & Packages — Selva Web Studio",
    summary:
      "Custom React websites, e-commerce & booking catalogs, live Supabase Admin CRMs, AI assistants, analytics dashboards, and cloud care."
  },
  {
    route: "work",
    image: "https://selvawebstudio.vercel.app/work-hero.jpg",
    breadcrumbName: "Client Work",
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Selva Web Studio",
      url: "https://selvawebstudio.vercel.app/work",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "2",
        bestRating: "5"
      }
    },
    title: "Client Work & 5/5 Verified Review | Selva Web Studio",
    description:
      "Explore Selva Web Studio’s live client launches: New Look Designer Studio (Chennai couture + Supabase CRM) and ChikaraTech (India, Malaysia & Japan EdTech + Enterprise IT platform).",
    heading: "Client Work & Verified 5/5 Review — Selva Web Studio",
    summary:
      "Featured launches: New Look Designer Studio (7-page couture site + live Admin CRM) and ChikaraTech (JLPT N5 Japanese School & Enterprise IT hub across India, Malaysia & Japan)."
  },
  {
    route: "contact",
    image: "https://selvawebstudio.vercel.app/contact-hero.jpg",
    breadcrumbName: "Contact",
    title: "Request a Project Quote | Contact Selva Web Studio",
    description:
      "Request transparent, direct-founder pricing from Selva Web Studio. Use our interactive scope builder to send your project brief directly via WhatsApp (+91 88380 38576) or Email.",
    heading: "Contact & Project Scope Builder — Selva Web Studio",
    summary:
      "Get a custom website or CRM quote from Selvakumar S via WhatsApp (+91 88380 38576) or email (contact.s.selvakumar@gmail.com)."
  }
];

function escapeAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

for (const item of ROUTES) {
  const url = `https://selvawebstudio.vercel.app/${item.route}`;
  const safeTitle = escapeAttr(item.title);
  const safeDesc = escapeAttr(item.description);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${item.image}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${item.image}" />`
    )
    .replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://selvawebstudio.vercel.app/"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: item.breadcrumbName,
            item: url
          }
        ]
      })}</script>${
        item.extraSchema
          ? `\n<script type="application/ld+json">${JSON.stringify(item.extraSchema)}</script>`
          : ""
      }\n</head>`
    )
    .replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      `<noscript><main style="padding:2rem;font-family:sans-serif;max-width:820px;margin:auto;"><h1>${escapeAttr(
        item.heading
      )}</h1><p>${escapeAttr(
        item.summary
      )}</p><p>Contact: +91 88380 38576 | contact.s.selvakumar@gmail.com</p></main></noscript>`
    );

  const outDir = path.join(distDir, item.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

console.log(`Generated static SEO HTML for ${ROUTES.length} routes.`);
