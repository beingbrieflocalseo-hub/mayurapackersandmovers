// Static site generator for Mayura Packers and Movers.
// Usage:  node build.mjs      →  writes the finished website into ./dist
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  site, business as B, nav, hero, intro, services, whyChoose, process as steps,
  gallery, serviceAreas, faqs, enquiry, seo,
} from "./src/config.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, "dist");
const IMG_DIR = path.join(ROOT, "assets", "img");

// ---------------------------------------------------------------- helpers
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const A = B.address;
const fullAddress = `${A.street}, ${A.area}, ${A.city}, ${A.state} ${A.postalCode}`;
const url = (p = "") => `${site.url.replace(/\/$/, "")}/${p}`.replace(/\/index\.html$/, "/");
const href = (p) => `${site.basePath}/${p}`.replace(/\/{2,}/g, "/");
const asset = (p) => href(`assets/${p}`);
const tel = `tel:${B.phoneTel}`;
const waLink = (text) =>
  `https://wa.me/${B.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
const mapQuery = encodeURIComponent(`${A.street}, ${A.area}, ${A.city}, ${A.state} ${A.postalCode}`);
const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

// Discover the available responsive widths for each photo
const widthsFor = (name) =>
  fs.readdirSync(IMG_DIR)
    .map((f) => f.match(new RegExp(`^${name}-(\\d+)\\.webp$`)))
    .filter(Boolean)
    .map((m) => +m[1])
    .sort((a, b) => a - b);

function img({ name, alt, sizes = "100vw", lazy = true, cls = "", focus = "", w = 1672, h = 941 }) {
  const ws = widthsFor(name);
  const srcset = ws.map((x) => `${asset(`img/${name}-${x}.webp`)} ${x}w`).join(", ");
  const mid = ws.includes(1280) ? 1280 : ws[ws.length - 1];
  return `<img src="${asset(`img/${name}-${mid}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${
    cls ? ` class="${cls}"` : ""
  }${focus ? ` style="object-position:${focus}"` : ""} ${
    lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high" decoding="async"'
  }>`;
}

const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  package: '<path d="m16.5 9.4-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05M12 22.08V12"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  car: '<path d="M3 17v-5l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 7l2 5v5"/><path d="M3 17h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4z"/><path d="M8 2v16M16 6v16"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
};
const icon = (n, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;
const waIcon = (cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.8 11.8 0 0 0-3.48-8.41z"/></svg>`;

const btn = (label, hrefv, kind = "primary", extra = "") =>
  `<a class="btn btn--${kind}" href="${hrefv}"${extra}>${label}</a>`;

// ---------------------------------------------------------------- components
const topbar = () => `
<div class="topbar">
  <div class="container topbar__inner">
    <span class="topbar__item">${icon("pin")} ${esc(A.area)}, ${esc(A.city)}, ${esc(A.state)}</span>
    <a class="topbar__item" href="${tel}">${icon("phone")} ${esc(B.phoneDisplay)}</a>
  </div>
</div>`;

const header = (current) => `
<header class="header" id="top">
  <div class="container header__inner">
    <a class="brand" href="${href("index.html")}" aria-label="${esc(B.name)} – home">
      <img src="${asset("img/logo.png")}" width="${345}" height="${201}" alt="${esc(B.name)} logo">
    </a>
    <nav class="nav" id="site-nav" aria-label="Main navigation">
      <ul>
        ${nav
          .map(
            (n) =>
              `<li><a href="${href(n.href)}"${n.href === current ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`
          )
          .join("")}
      </ul>
      <div class="nav__cta">
        <a class="btn btn--ghost btn--sm" href="${tel}">${icon("phone")} ${esc(B.phoneDisplay)}</a>
        <a class="btn btn--primary btn--sm" href="${href("index.html")}#enquiry">Get Free Moving Quote</a>
      </div>
    </nav>
    <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
      ${icon("menu", "nav-toggle__open")}${icon("close", "nav-toggle__close")}
    </button>
  </div>
</header>`;

const enquiryForm = (variant = "quote") => {
  const isQuote = variant === "quote";
  const id = isQuote ? "quote-form" : "contact-form";
  return `
<form class="form" id="${id}" data-wa-form="${variant}" data-wa="${B.whatsappNumber}" novalidate>
  <div class="form__grid">
    <div class="field">
      <label for="${id}-name">Customer Name <span class="req" aria-hidden="true">*</span></label>
      <input id="${id}-name" name="name" type="text" autocomplete="name" required placeholder="Your full name">
      <p class="field__error" role="alert"></p>
    </div>
    <div class="field">
      <label for="${id}-mobile">Mobile Number <span class="req" aria-hidden="true">*</span></label>
      <input id="${id}-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" required placeholder="e.g. 9876543210">
      <p class="field__error" role="alert"></p>
    </div>
    ${
      isQuote
        ? `
    <div class="field">
      <label for="${id}-from">Moving From <span class="req" aria-hidden="true">*</span></label>
      <input id="${id}-from" name="from" type="text" autocomplete="off" required placeholder="Pickup area / town">
      <p class="field__error" role="alert"></p>
    </div>
    <div class="field">
      <label for="${id}-to">Moving To <span class="req" aria-hidden="true">*</span></label>
      <input id="${id}-to" name="to" type="text" autocomplete="off" required placeholder="Drop area / town">
      <p class="field__error" role="alert"></p>
    </div>
    <div class="field">
      <label for="${id}-date">Moving Date</label>
      <input id="${id}-date" name="date" type="date">
      <p class="field__error" role="alert"></p>
    </div>
    <div class="field">
      <label for="${id}-type">Type of Shifting <span class="req" aria-hidden="true">*</span></label>
      <select id="${id}-type" name="type" required>
        <option value="" selected disabled>Select type</option>
        ${enquiry.shiftTypes.map((t) => `<option>${esc(t)}</option>`).join("")}
      </select>
      <p class="field__error" role="alert"></p>
    </div>`
        : ""
    }
    <div class="field field--full">
      <label for="${id}-notes">${isQuote ? "Additional Requirements" : "Your Message"}${
        isQuote ? "" : ' <span class="req" aria-hidden="true">*</span>'
      }</label>
      <textarea id="${id}-notes" name="notes" rows="4" ${isQuote ? "" : "required"} placeholder="${
        isQuote
          ? "Items to move, floor / lift availability, packing needed, etc."
          : "Tell us what you would like help with"
      }"></textarea>
      <p class="field__error" role="alert"></p>
    </div>
  </div>
  <button class="btn btn--whatsapp btn--lg btn--block" type="submit">${waIcon()} Send Enquiry on WhatsApp</button>
  <p class="form__note">Pressing the button opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
</form>`;
};

const serviceCard = (s) => `
<article class="card reveal" id="${s.id}">
  <div class="card__media">${img({ name: s.image, alt: s.imageAlt, sizes: "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw", focus: s.focus })}
  </div>
  <div class="card__body">
    <span class="card__icon">${icon(s.icon)}</span>
    <h3>${esc(s.title)}</h3>
    <p class="card__summary">${esc(s.summary)}</p>
    <ul class="ticks">${s.bullets.map((b) => `<li>${icon("check")}<span>${esc(b)}</span></li>`).join("")}</ul>
    <a class="card__link" href="${waLink(`Hello Mayura Packers and Movers, I would like to enquire about ${s.title}.`)}" target="_blank" rel="noopener">Enquire on WhatsApp ${icon("arrow")}</a>
  </div>
</article>`;

const galleryGrid = (items) => `
<div class="gallery">
  ${items
    .map(
      (g) => `
  <button class="gallery__item${g.span === "wide" ? " gallery__item--wide" : ""} reveal" type="button" data-full="${asset(
        `img/${g.image}-${widthsFor(g.image).slice(-1)[0]}.webp`
      )}" data-alt="${esc(g.alt)}" aria-label="Open photo: ${esc(g.alt)}">
    ${img({ name: g.image, alt: g.alt, sizes: g.span === "wide" ? "(min-width:900px) 66vw, 100vw" : "(min-width:900px) 33vw, 50vw" })}
    <span class="gallery__zoom">${icon("zoom")}</span>
  </button>`
    )
    .join("")}
</div>
<dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
  <button class="lightbox__close" type="button" aria-label="Close photo">${icon("close")}</button>
  <img alt="" src="">
  <p class="lightbox__caption"></p>
</dialog>`;

const sectionHead = (eyebrow, title, sub = "", level = 2, center = true) =>
  `<div class="section-head${center ? " section-head--center" : ""} reveal">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
    <h${level}>${title}</h${level}>
    ${sub ? `<p class="lead">${sub}</p>` : ""}
  </div>`;

const sections = {
  hero: () => `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg">${img({ name: hero.image, alt: hero.imageAlt, sizes: "100vw", lazy: false })}</div>
  <div class="hero__overlay"></div>
  <div class="container hero__content">
    <p class="eyebrow eyebrow--light">${esc(hero.eyebrow)}</p>
    <h1 id="hero-title">${esc(hero.title)}</h1>
    <p class="hero__sub">${esc(hero.subtitle)}</p>
    <div class="hero__cta">
      ${btn(`${hero.primaryCta} ${icon("arrow")}`, "#enquiry", "primary lg")}
      ${btn(`${icon("phone")} Call Now: ${esc(B.phoneDisplay)}`, tel, "light lg")}
    </div>
    <ul class="hero__chips" aria-label="Our promise">
      ${hero.highlights.map((h) => `<li>${icon("check")} ${esc(h)}</li>`).join("")}
    </ul>
  </div>
</section>`,

  intro: () => `
<section class="section" id="about">
  <div class="container split">
    <div class="split__media reveal">
      ${img({ name: intro.image, alt: intro.imageAlt, sizes: "(min-width:900px) 50vw, 100vw" })}
      <div class="split__badge">${icon("shield")}<span>Careful packing<br>&amp; handling</span></div>
    </div>
    <div class="split__text reveal">
      <p class="eyebrow">${esc(intro.eyebrow)}</p>
      <h2>${esc(intro.title)}</h2>
      ${intro.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <ul class="ticks ticks--lg">${intro.points.map((p) => `<li>${icon("check")}<span>${esc(p)}</span></li>`).join("")}</ul>
      <div class="btn-row">
        ${btn(`${waIcon()} Chat on WhatsApp`, waLink("Hello Mayura Packers and Movers, I would like to enquire about your moving services."), "whatsapp", ' target="_blank" rel="noopener"')}
        ${btn(`${icon("phone")} ${esc(B.phoneDisplay)}`, tel, "outline")}
      </div>
    </div>
  </div>
</section>`,

  services: (full = false) => `
<section class="section section--tint" id="services">
  <div class="container">
    ${sectionHead(
      "Our Services",
      full ? "Packing and Moving Services in Mayiladuthurai" : "Packing and Moving Services for Every Kind of Shift",
      "From a single piece of furniture to a full home or office, tell us what you need to move. All services are enquiry-based, and we will confirm the details with you."
    )}
    <div class="cards">${services.map(serviceCard).join("")}</div>
    <p class="fineprint reveal">Service availability and pricing are confirmed when you enquire. Call ${esc(B.phoneDisplay)} or send us a WhatsApp message.</p>
  </div>
</section>`,

  why: () => `
<section class="section section--navy" id="why-us">
  <div class="container">
    ${sectionHead("Why Choose Us", `Why Choose ${esc(B.name)}?`, "A simple, careful approach to moving, built around clear communication.", 2).replace("section-head ", "section-head section-head--light ")}
    <div class="features">
      ${whyChoose
        .map(
          (f) => `
      <div class="feature reveal">
        <span class="feature__icon">${icon(f.icon)}</span>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.text)}</p>
      </div>`
        )
        .join("")}
    </div>
  </div>
</section>`,

  process: () => `
<section class="section" id="process">
  <div class="container">
    ${sectionHead("Our Moving Process", "Four Simple Steps to a Smooth Move", "No complicated paperwork. Just a clear process from the first call to the final delivery.")}
    <ol class="timeline">
      ${steps
        .map(
          (s, i) => `
      <li class="timeline__step reveal">
        <span class="timeline__num">${i + 1}</span>
        <h3>Step ${i + 1} – ${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </li>`
        )
        .join("")}
    </ol>
    <div class="center reveal">${btn(`Start With a Free Quote ${icon("arrow")}`, "#enquiry", "primary lg")}</div>
  </div>
</section>`,

  gallery: (all = true) => `
<section class="section section--tint" id="gallery">
  <div class="container">
    ${sectionHead("Photo Gallery", "Packing, Wrapping, Loading and Moving", "A look at how Mayura Packers and Movers prepares furniture and household goods for a move.")}
    ${galleryGrid(gallery)}
    ${all ? "" : ""}
  </div>
</section>`,

  areas: () => `
<section class="section" id="areas">
  <div class="container split split--areas">
    <div class="split__text reveal">
      <p class="eyebrow">Service Areas</p>
      <h2>${esc(serviceAreas.title)}</h2>
      ${serviceAreas.intro.map((p) => `<p>${esc(p)}</p>`).join("")}
      <h3 class="areas__sub">Based in ${esc(serviceAreas.primary)}</h3>
      <p>Looking for the best packers and movers in Mayiladuthurai for your next shift? Get in touch, explain what you need and compare our quotation for yourself.</p>
    </div>
    <div class="areas reveal">
      <h3>Nearby places you can ask about</h3>
      <ul class="chips">
        <li class="chip chip--primary">${icon("pin")} ${esc(serviceAreas.primary)}</li>
        ${serviceAreas.nearby.map((n) => `<li class="chip">${esc(n)}</li>`).join("")}
      </ul>
      <p class="fineprint">${esc(serviceAreas.note)}</p>
    </div>
  </div>
</section>`,

  quote: () => `
<section class="section section--quote" id="enquiry">
  <div class="container quote">
    <div class="quote__intro reveal">
      <p class="eyebrow eyebrow--light">Free Moving Quote</p>
      <h2>${esc(enquiry.title)}</h2>
      <p>${esc(enquiry.subtitle)}</p>
      <ul class="quote__contact">
        <li>${icon("phone")}<span><strong>Call us</strong><a href="${tel}">${esc(B.phoneDisplay)}</a></span></li>
        <li>${waIcon()}<span><strong>WhatsApp</strong><a href="${waLink("Hello Mayura Packers and Movers, I would like a moving quote.")}" target="_blank" rel="noopener">Chat with us now</a></span></li>
        <li>${icon("pin")}<span><strong>Visit</strong>${esc(A.street)}, ${esc(A.area)}, ${esc(A.city)}</span></li>
      </ul>
    </div>
    <div class="quote__card reveal">${enquiryForm("quote")}</div>
  </div>
</section>`,

  faq: () => `
<section class="section section--tint" id="faq">
  <div class="container container--narrow">
    ${sectionHead("FAQs", "Frequently Asked Questions", "Quick answers about moving with Mayura Packers and Movers.")}
    <div class="faq reveal">
      ${faqs
        .map(
          (f) => `
      <details>
        <summary>${esc(f.q)}</summary>
        <p>${esc(f.a)}</p>
      </details>`
        )
        .join("")}
    </div>
  </div>
</section>`,

  contactInfo: (withForm = false) => `
<section class="section" id="contact">
  <div class="container">
    ${sectionHead("Contact Us", `Contact ${esc(B.name)}`, "Call, WhatsApp or visit us in Moongilthottam, Mayiladuthurai.", withForm ? 1 : 2)}
    <div class="contact">
      <div class="contact__info reveal">
        <h3>${esc(B.name)}</h3>
        <address>
          <span class="contact__row">${icon("pin")}<span>${esc(A.street)},<br>${esc(A.area)},<br>${esc(A.city)},<br>${esc(A.state)} – ${esc(A.postalCode)}.</span></span>
          <span class="contact__row">${icon("phone")}<a href="${tel}">${esc(B.phoneDisplay)}</a></span>
        </address>
        <div class="btn-row btn-row--stack">
          ${btn(`${icon("phone")} Click to Call`, tel, "primary")}
          ${btn(`${waIcon()} WhatsApp Chat`, waLink("Hello Mayura Packers and Movers, I would like to enquire about your moving services."), "whatsapp", ' target="_blank" rel="noopener"')}
          ${btn(`${icon("pin")} Get Directions`, mapLink, "outline", ' target="_blank" rel="noopener"')}
        </div>
        ${withForm ? `<div class="contact__form"><h3>Send us an enquiry</h3>${enquiryForm("contact")}</div>` : ""}
      </div>
      <div class="contact__map reveal">
        <iframe title="Map showing ${esc(B.name)}, ${esc(fullAddress)}" src="${mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </div>
</section>`,

  pageBanner: (title, sub, eyebrow, image, alt) => `
<section class="page-banner">
  <div class="page-banner__bg">${img({ name: image, alt, sizes: "100vw", lazy: false })}</div>
  <div class="page-banner__overlay"></div>
  <div class="container page-banner__content">
    <p class="eyebrow eyebrow--light">${esc(eyebrow)}</p>
    <h1>${esc(title)}</h1>
    <p>${esc(sub)}</p>
  </div>
</section>`,

  cta: () => `
<section class="cta-band">
  <div class="container cta-band__inner">
    <div>
      <h2>Planning a move? Talk to Mayura Packers and Movers.</h2>
      <p>Call or WhatsApp us with your requirements and we will help you plan it.</p>
    </div>
    <div class="btn-row">
      ${btn(`${icon("phone")} ${esc(B.phoneDisplay)}`, tel, "light lg")}
      ${btn(`${waIcon()} WhatsApp`, waLink("Hello Mayura Packers and Movers, I would like a moving quote."), "whatsapp lg", ' target="_blank" rel="noopener"')}
    </div>
  </div>
</section>`,
};

const footer = () => `
<footer class="footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <a href="${href("index.html")}" class="footer__logo" aria-label="${esc(B.name)} – home"><img src="${asset("img/logo.png")}" width="345" height="201" alt="${esc(B.name)} logo" loading="lazy"></a>
      <p>${esc(B.name)} is a packing and moving service in ${esc(B.locality)}, ${esc(A.state)}, helping families and businesses with household shifting, office relocation and furniture moving.</p>
    </div>
    <div>
      <h3>Quick Links</h3>
      <ul>
        ${nav.map((n) => `<li><a href="${href(n.href)}">${esc(n.label)}</a></li>`).join("")}
        <li><a href="${href("index.html")}#enquiry">Get Free Quote</a></li>
        <li><a href="${href("index.html")}#faq">FAQs</a></li>
      </ul>
    </div>
    <div>
      <h3>Our Services</h3>
      <ul>
        ${services.map((s) => `<li><a href="${href("services.html")}#${s.id}">${esc(s.title)}</a></li>`).join("")}
      </ul>
    </div>
    <div>
      <h3>Contact</h3>
      <address>
        <p>${esc(A.street)},<br>${esc(A.area)},<br>${esc(A.city)}, ${esc(A.state)} – ${esc(A.postalCode)}.</p>
        <p><a href="${tel}">${icon("phone")} ${esc(B.phoneDisplay)}</a></p>
        <p><a href="${waLink("Hello Mayura Packers and Movers, I would like to enquire about your moving services.")}" target="_blank" rel="noopener">${waIcon()} Chat on WhatsApp</a></p>
      </address>
    </div>
  </div>
  <div class="footer__bar">
    <div class="container footer__bar-inner">
      <p>&copy; ${new Date().getFullYear()} ${esc(B.name)}. All rights reserved.</p>
      <p>Packers and Movers in ${esc(B.locality)}, ${esc(A.state)}</p>
    </div>
  </div>
</footer>`;

const floating = () => `
<div class="floating" aria-label="Quick contact">
  <a class="floating__btn floating__btn--call" href="${tel}" aria-label="Call ${esc(B.name)} on ${esc(B.phoneDisplay)}">${icon("phone")}<span class="floating__label">Call</span></a>
  <a class="floating__btn floating__btn--wa" href="${waLink("Hello Mayura Packers and Movers, I would like to enquire about your moving services.")}" target="_blank" rel="noopener" aria-label="Chat with ${esc(B.name)} on WhatsApp">${waIcon()}<span class="floating__label">WhatsApp</span></a>
</div>`;

// ---------------------------------------------------------------- structured data
const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["MovingCompany", "LocalBusiness"],
  "@id": `${url()}#business`,
  name: B.name,
  url: url(),
  image: url(seo.ogImage),
  logo: url("assets/img/logo.png"),
  telephone: B.phoneTel,
  description:
    "Packers and movers in Mayiladuthurai, Tamil Nadu offering household shifting, office relocation, local shifting, packing, loading and unloading and furniture moving.",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${A.street}, ${A.area}`,
    addressLocality: A.city,
    addressRegion: A.state,
    postalCode: A.postalCode,
    addressCountry: A.country,
  },
  areaServed: [{ "@type": "City", name: serviceAreas.primary }],
  hasMap: mapLink,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Packing and moving services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, areaServed: "Mayiladuthurai" },
    })),
  },
});
const faqSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
const crumbSchema = (name, p) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: url() },
    { "@type": "ListItem", position: 2, name, item: url(p) },
  ],
});

// ---------------------------------------------------------------- page shell
function layout({ meta, current, body, schemas = [], preload, noindex = false }) {
  const canonical = meta.path === "index.html" ? url() : url(meta.path);
  const ld = [businessSchema(), ...schemas]
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n");
  return `<!doctype html>
<html lang="${site.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="${site.themeColor}">
<meta name="geo.region" content="IN-TN">
<meta name="geo.placename" content="${esc(B.locality)}">
<link rel="icon" type="image/png" sizes="32x32" href="${asset("img/favicon-32.png")}">
<link rel="apple-touch-icon" href="${asset("img/apple-touch-icon.png")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(B.name)}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${url(seo.ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Mayura Packers and Movers team carrying wrapped furniture beside a moving truck">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${url(seo.ogImage)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700;800&display=swap">
${preload || ""}
<link rel="stylesheet" href="${asset("css/styles.css")}">
${ld}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${topbar()}
${header(current)}
<main id="main">
${body}
</main>
${footer()}
${floating()}
<script src="${asset("js/main.js")}" defer></script>
</body>
</html>
`;
}

const heroPreload = (name) => {
  const ws = widthsFor(name);
  return `<link rel="preload" as="image" type="image/webp" imagesrcset="${ws
    .map((w) => `${asset(`img/${name}-${w}.webp`)} ${w}w`)
    .join(", ")}" imagesizes="100vw" fetchpriority="high">`;
};

// ---------------------------------------------------------------- pages
const pages = {
  "index.html": () =>
    layout({
      meta: seo.home,
      current: "index.html",
      preload: heroPreload(hero.image),
      schemas: [faqSchema()],
      body: [
        sections.hero(),
        sections.intro(),
        sections.services(),
        sections.why(),
        sections.process(),
        sections.gallery(),
        sections.areas(),
        sections.quote(),
        sections.faq(),
        sections.contactInfo(false),
      ].join("\n"),
    }),

  "services.html": () =>
    layout({
      meta: seo.services,
      current: "services.html",
      preload: heroPreload("loading-sofa-truck"),
      schemas: [crumbSchema("Services", seo.services.path)],
      body: [
        sections.pageBanner(
          "Packing and Moving Services in Mayiladuthurai",
          "Household shifting, office relocation, local shifting, packing, loading and unloading, furniture moving and more.",
          "Our Services",
          "loading-sofa-truck",
          "Movers loading a wrapped sofa into a Mayura Packers and Movers truck"
        ),
        sections.services(true),
        sections.why(),
        sections.process(),
        sections.quote(),
        sections.cta(),
      ].join("\n"),
    }),

  "gallery.html": () =>
    layout({
      meta: seo.gallery,
      current: "gallery.html",
      preload: heroPreload("packing-team-in-action"),
      schemas: [crumbSchema("Gallery", seo.gallery.path)],
      body: [
        sections.pageBanner(
          "Our Packing and Moving Gallery",
          "See how furniture is wrapped, goods are packed and loads are handled by Mayura Packers and Movers.",
          "Photo Gallery",
          "packing-team-in-action",
          "Mayura team packing cartons and wrapping furniture in a living room"
        ),
        sections.gallery(),
        sections.cta(),
      ].join("\n"),
    }),

  "contact.html": () =>
    layout({
      meta: seo.contact,
      current: "contact.html",
      preload: heroPreload("moving-truck"),
      schemas: [crumbSchema("Contact", seo.contact.path)],
      body: [
        sections.pageBanner(
          "Contact Mayura Packers and Movers",
          "Call, WhatsApp or visit us in Moongilthottam, Mayiladuthurai for a free moving quote.",
          "Get in Touch",
          "moving-truck",
          "Mayura Packers and Movers truck parked outside a house"
        ).replace(/<h1>(.*?)<\/h1>/, "<p class=\"page-banner__title\" role=\"presentation\">$1</p>"),
        sections.contactInfo(true),
      ].join("\n"),
    }),

  "404.html": () =>
    layout({
      meta: seo.notFound,
      current: "",
      noindex: true,
      body: `
<section class="section notfound">
  <div class="container center">
    <p class="eyebrow">Error 404</p>
    <h1>We could not find that page</h1>
    <p class="lead">The page may have moved. Head back to the home page, or call us and we will help directly.</p>
    <div class="btn-row btn-row--center">
      ${btn("Back to Home", href("index.html"), "primary lg")}
      ${btn(`${icon("phone")} ${esc(B.phoneDisplay)}`, tel, "outline lg")}
    </div>
  </div>
</section>`,
    }),
};

// ---------------------------------------------------------------- write dist
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "assets", "css"), { recursive: true });
fs.mkdirSync(path.join(DIST, "assets", "js"), { recursive: true });
fs.cpSync(IMG_DIR, path.join(DIST, "assets", "img"), { recursive: true });
fs.copyFileSync(path.join(ROOT, "src", "styles.css"), path.join(DIST, "assets", "css", "styles.css"));
fs.copyFileSync(path.join(ROOT, "src", "main.js"), path.join(DIST, "assets", "js", "main.js"));
fs.copyFileSync(path.join(IMG_DIR, "favicon-32.png"), path.join(DIST, "favicon.ico"));

for (const [file, render] of Object.entries(pages)) {
  fs.writeFileSync(path.join(DIST, file), render());
}

const indexable = ["index.html", "services.html", "gallery.html", "contact.html"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (p) => `  <url>
    <loc>${p === "index.html" ? url() : url(p)}</loc>
    <lastmod>${site.lastModified}</lastmod>
    <changefreq>${p === "index.html" ? "weekly" : "monthly"}</changefreq>
    <priority>${p === "index.html" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(DIST, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${url("sitemap.xml")}\n`
);
fs.writeFileSync(
  path.join(DIST, "vercel.json"),
  JSON.stringify(
    {
      headers: [
        { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      ],
    },
    null,
    2
  )
);
console.log("Built", Object.keys(pages).length, "pages →", DIST);
