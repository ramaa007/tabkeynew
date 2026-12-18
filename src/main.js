import { categories, faqs, insights, legalPages, projects, services, systems } from "./content.js";

const main = document.querySelector("#main");
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");
const pathFor = (path) => path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
const currentPath = () => pathFor(window.location.pathname);
const link = (href, label, cls = "") => `<a class="${cls}" href="${href}">${label}</a>`;
const cta = (href = "/contact", label = "Ignite Your Growth", cls = "button button--cyan") => link(href, `${label}<span aria-hidden="true"> ↗</span>`, cls);
const visual = (name, label = "") => `<div class="visual visual--${name}" role="img" aria-label="${label || "Abstract digital composition"}"><span class="visual__index">TK—${name.toUpperCase()}</span><span class="visual__orbit visual__orbit--one"></span><span class="visual__orbit visual__orbit--two"></span><span class="visual__core"></span><span class="visual__caption">CONNECTED BY DESIGN</span></div>`;

function renderHeader() {
  const nav = [["Services", "/services"], ["Portfolio", "/portfolio"], ["Systems", "/systems"], ["About", "/about"], ["Insights", "/insights"], ["Contact", "/contact"]];
  header.innerHTML = `<div class="nav-shell"><a class="brand" href="/" aria-label="TabKey Digital home"><span class="brand__name">TabKey<span>Digital</span></span><span class="brand__dot"></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span class="sr-only">Open navigation</span></button><nav id="primary-nav" class="primary-nav" aria-label="Main navigation">${nav.map(([title, href]) => link(href, title, currentPath() === href ? "is-active" : "")).join("")}</nav><div class="nav-actions"><a class="button button--outline button--small" href="https://wa.me/61425859901" target="_blank" rel="noreferrer">WhatsApp Direct <span aria-hidden="true">↗</span></a>${cta("/contact", "Ignite Your Growth", "button button--cyan button--small")}</div></div>`;
}

function renderFooter() {
  footer.innerHTML = `<div class="footer-top"><div class="footer-intro"><a class="brand brand--footer" href="/"><span class="brand__name">TabKey<span>Digital</span></span><span class="brand__dot"></span></a><p>We bring creative thinking, digital experiences and intelligent systems together to help businesses move forward.</p><a class="footer-email" href="mailto:info@squareconnectgroup.com">info@squareconnectgroup.com ↗</a></div><div class="footer-column"><span class="eyebrow">Explore</span><a href="/services">Services</a><a href="/portfolio">Portfolio</a><a href="/systems">Systems</a><a href="/about">About</a><a href="/insights">Insights</a></div><div class="footer-column"><span class="eyebrow">Capabilities</span>${services.slice(0, 5).map((service) => `<a href="/services#${service.slug}">${service.title}</a>`).join("")}</div><div class="footer-column"><span class="eyebrow">Find us</span><span>1644 Logan Road,<br>Mount Gravatt QLD 4122<br>Australia</span><a href="https://wa.me/61425859901" target="_blank" rel="noreferrer">WhatsApp: +61 425 859 901 ↗</a><a href="mailto:info@squareconnectgroup.com">Send us an email ↗</a></div></div><div class="footer-wordmark" aria-hidden="true">TABKEY<span>®</span></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} TabKey Digital</span><span>Brisbane, Queensland · Australia</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/security">Security</a></div><span class="footer-made">WE BUILD THE SYSTEM, NOT JUST THE SITE.</span></div>`;
}

function pageHero(eyebrow, title, desc, dark = true, extra = "") {
  return `<section class="page-hero ${dark ? "section-dark" : "section-light"}"><div class="page-hero__copy"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p class="lead">${desc}</p>${extra}</div><div class="page-hero__art">${visual("hero", "Abstract electric-blue signal composition")}</div><span class="hero-coordinate">27° 33′ 44.4″ S<br>153° 04′ 43.2″ E</span></section>`;
}

function serviceList() {
  return services.map((service) => `<a class="service-row" href="/services#${service.slug}"><span class="mono">${service.number}</span><span class="service-row__title">${service.title}</span><span class="service-row__description">${service.short}</span><span class="service-row__arrow" aria-hidden="true">↗</span></a>`).join("");
}

function home() {
  return `<section class="hero section-dark"><div class="hero__copy"><span class="eyebrow"><span class="status-dot"></span> CREATIVE TECHNOLOGY · DIGITAL SOLUTIONS · BUSINESS GROWTH</span><h1>We build the<br><span class="text-outline">system,</span><br>not just the site<span class="accent">.</span></h1><p class="hero__intro">From digital experiences to intelligent business systems, we bring creativity, technology and strategy together to help businesses move forward.</p><div class="hero__actions">${cta()}${link("/portfolio", "Explore Our Work <span aria-hidden='true'>↘</span>", "text-link")}</div></div><div class="hero__visual">${visual("hero", "Abstract electric-blue signal composition")}</div><div class="hero__meta"><span>INDEPENDENT THINKING. CONNECTED EXECUTION.</span><span>BRISBANE · AUSTRALIA</span></div><a class="scroll-cue" href="#approach"><span></span>SCROLL TO EXPLORE</a></section>
  <section id="approach" class="approach section-dark section-pad"><div class="section-heading"><span class="eyebrow">A connected approach</span><h2>One thought<br>leads to the next<span class="accent">.</span></h2></div><div class="approach-track">${["Strategy", "Design", "Development", "Automation", "Growth"].map((stage, i) => `<div class="approach-step"><span class="mono">0${i + 1}</span><span class="approach-step__dot"></span><strong>${stage}</strong></div>`).join("")}</div></section>
  <section class="intro section-light section-pad"><div class="intro__visual">${visual("intro", "Minimal editorial studio-inspired abstract composition")}</div><div class="intro__copy"><span class="eyebrow">A bigger picture</span><h2>A beautiful website is only the beginning<span class="accent">.</span></h2><p>Your digital presence should do more than look good. It should communicate your value, connect your operations and create better opportunities for growth.</p>${link("/about", "Who We Are <span aria-hidden='true'>↗</span>", "text-link text-link--dark")}</div><span class="intro__note mono">THINK BEYOND THE SCREEN — 01/05</span></section>
  <section class="philosophy section-dark section-pad"><div class="section-heading"><span class="eyebrow">What we believe</span><h2>Good work connects<br>the dots<span class="accent">.</span></h2></div><div class="philosophy-grid">${[["01", "Creative meets technical", "Great digital experiences combine creative direction with technical execution."], ["02", "Everything connected", "Your website, brand, digital marketing and business systems should work together."], ["03", "Beyond the launch", "A successful digital presence evolves with your business. We build with the future in mind."]].map(([n, title, text]) => `<article class="philosophy-item"><span class="mono">${n} / 03</span><span class="philosophy-item__mark" aria-hidden="true">✳</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></section>
  <section class="systems-preview section-light section-pad"><div class="split-heading"><div><span class="eyebrow">Developed systems</span><h2>Technology that works<br>beyond the screen<span class="accent">.</span></h2></div><p>Distinct ideas for connected business operations. Product details and capabilities are being confirmed—get in touch to discuss a solution.</p></div><div class="system-grid">${systems.map((item, i) => `<a class="system-tile" href="${item.href}"><div class="system-tile__art">${visual(item.visual)}</div><span class="mono">0${i + 1} — ${item.category}</span><h3>${item.title}</h3><p>${item.description}</p><span class="text-link text-link--dark">Learn more ↗</span></a>`).join("")}</div></section>
  <section class="statement section-dark"><div class="statement__art">${visual("statement", "Abstract connected line system")}</div><span class="eyebrow">From first thought to what's next</span><h2>Strategy to automation.<br><span class="text-outline">One connected team.</span></h2><span class="statement__index mono">TKD / 2026</span></section>
  <section class="services-preview section-light section-pad"><div class="split-heading"><div><span class="eyebrow">What we bring together</span><h2>Everything your digital<br>presence needs<span class="accent">.</span></h2></div><p>Creative thinking and technical execution, connected across the things your business needs to move forward.</p></div><div class="service-list">${serviceList()}</div><div class="section-end-link">${link("/services", "Explore all services ↗", "text-link text-link--dark")}</div></section>
  <section class="process section-dark section-pad"><div class="section-heading"><span class="eyebrow">Our process</span><h2>Clear thinking.<br>Considered making<span class="accent">.</span></h2></div><div class="process-list">${[["01", "Discover & understand", "Start with your business, your audience and the real challenge."], ["02", "Plan & strategise", "Set a clear direction for the work and what it needs to achieve."], ["03", "Design & develop", "Bring the right ideas to life through creative and technical craft."], ["04", "Launch & optimise", "Put the work into the world, learn and keep improving."]].map(([n, title, desc]) => `<article class="process-row"><span class="mono">${n}</span><h3>${title}</h3><p>${desc}</p><span aria-hidden="true">↘</span></article>`).join("")}</div></section>
  <section class="industries section-light section-pad"><span class="eyebrow">Who we work with</span><h2>Different industries.<br>Connected possibilities<span class="accent">.</span></h2><div class="industry-cloud">${["Professional services", "Mortgage & finance", "Healthcare", "Hospitality", "Retail", "Trades & field services", "Startups & growing businesses"].map((industry, i) => `<span class="industry-word industry-word--${i + 1}">${industry}<sup>0${i + 1}</sup></span>`).join("")}</div></section>
  <section class="work section-dark section-pad"><div class="split-heading"><div><span class="eyebrow">Selected work</span><h2>Made for real<br>business needs<span class="accent">.</span></h2></div><p>Project stories are being prepared with verified outcomes and approved assets. Ask us about our work.</p></div><div class="project-grid">${projects.map((project, i) => `<a class="project-card project-card--${i + 1}" href="/portfolio"><div class="project-card__art">${visual(`project${i + 1}`, project.name)}</div><div class="project-card__meta"><span class="mono">${project.number} / ${project.industry}</span><span aria-hidden="true">↗</span></div><h3>${project.name}</h3><p>${project.note}</p></a>`).join("")}</div><div class="section-end-link">${link("/portfolio", "Explore selected work ↗", "text-link")}</div></section>
  <section class="testimonials section-light section-pad"><span class="eyebrow">In their words</span><div class="testimonial-box"><span class="quote-mark" aria-hidden="true">“</span><p>Approved client testimonials will be added here when genuine quotations and permissions are supplied.</p><div class="testimonial-controls"><span class="mono">CLIENT VOICE / PENDING APPROVAL</span><span class="mono">01 — 01</span></div></div></section>
  <section class="faq section-dark section-pad"><div class="faq__intro"><span class="eyebrow">Good to know</span><h2>A few things<br>you might be wondering<span class="accent">.</span></h2><p>Have another question? Start a conversation and we’ll take it from there.</p>${link("/contact", "Get in touch ↗", "text-link")}</div><div class="accordion">${faqs.map(([question, answer], i) => `<details class="faq-item"><summary><span class="mono">0${i + 1}</span><span>${question}</span><span class="faq-plus" aria-hidden="true">+</span></summary><p>${answer}</p></details>`).join("")}</div></section>
  <section class="final-cta section-light section-pad"><span class="eyebrow">An idea, a challenge, an opportunity?</span><h2>Let’s build something<br>worth remembering<span class="accent">.</span></h2><p>Tell us what you’re working towards. We’ll explore what we can build together.</p><div class="hero__actions">${cta()}<a class="button button--outline-dark" href="https://wa.me/61425859901" target="_blank" rel="noreferrer">WhatsApp Direct ↗</a></div></section>`;
}

function servicesPage() {
  return `${pageHero("Services / 08 capabilities", "Creative thinking. Technical execution. Connected solutions.", "We bring eight capabilities together around the challenges and opportunities that matter to your business.")}<section class="service-detail-list section-light section-pad">${services.map((service, i) => `<article id="${service.slug}" class="service-detail ${i % 2 ? "service-detail--reverse" : ""}"><div class="service-detail__visual">${visual(service.visual, `${service.title} abstract visual`)}</div><div class="service-detail__copy"><span class="eyebrow">${service.number} / ${service.title}</span><h2>${service.short}</h2><p>${service.description}</p><h3>What we deliver</h3><ul>${service.deliverables.map((item) => `<li>${item}</li>`).join("")}</ul><p class="related-services"><span class="mono">RELATED</span> ${services.filter((_, n) => n !== i).slice(0, 2).map((item) => link(`/services#${item.slug}`, item.title)).join(" · ")}</p>${cta("/contact", "Discuss this service")}</div></article>`).join("")}</section><section class="final-cta section-dark section-pad"><span class="eyebrow">Make the next move</span><h2>Let’s find the right<br>place to begin<span class="accent">.</span></h2><p>Tell us where your business is headed and what you need to make it happen.</p>${cta()}</section>`;
}

function portfolioPage() {
  return `${pageHero("Portfolio / selected work", "Work that connects creativity with real-world business needs.", "A look at the businesses and ideas we’ve had the opportunity to work with. Case details and approved project assets are being confirmed.")}<section class="portfolio-list section-dark section-pad">${projects.map((project, i) => `<article class="portfolio-case"><div class="portfolio-case__visual">${visual(`project${i + 1}`, project.name)}</div><div class="portfolio-case__copy"><span class="eyebrow">${project.number} / ${project.industry}</span><h2>${project.name}</h2><p>${project.note}</p><dl class="case-facts"><div><dt>Challenge</dt><dd>Project brief and approved details to be confirmed.</dd></div><div><dt>Approach</dt><dd>Creative and technical approach to be confirmed.</dd></div><div><dt>Outcome</dt><dd>${project.result}</dd></div></dl><a class="text-link" href="/contact">Ask us about this project ↗</a></div></article>`).join("")}</section><section class="final-cta section-light section-pad"><span class="eyebrow">Your project could be next</span><h2>Let’s make your<br>next move count<span class="accent">.</span></h2>${cta()}</section>`;
}

function systemsPage() {
  return `${pageHero("Systems / beyond the site", "Beyond websites. Into connected business systems.", "We explore digital tools and practical automation to help businesses connect their people, processes and customer experiences.")}<section class="systems-intro section-light section-pad"><div><span class="eyebrow">Built around real work</span><h2>Designed for the way<br>business actually moves<span class="accent">.</span></h2></div><p>Our in-house solution ideas range from workforce rostering to connected invoicing workflows. Each capability, integration and availability is confirmed before a project begins.</p></section><section class="systems-catalog section-light">${systems.map((item, i) => `<article class="system-feature"><div class="system-feature__art">${visual(item.visual, item.title)}</div><div class="system-feature__copy"><span class="eyebrow">0${i + 1} / ${item.category}</span><h2>${item.title}</h2><p>${item.description}</p><p class="availability-note">Capabilities, product status and availability: to be confirmed.</p>${link(item.href, "Explore this solution ↗", "text-link text-link--dark")}</div></article>`).join("")}</section><section class="final-cta section-dark section-pad"><span class="eyebrow">A system shaped around you</span><h2>Let’s connect<br>the moving parts<span class="accent">.</span></h2><p>Talk to us about a workflow, a product idea or a system challenge.</p>${cta()}</section>`;
}

function rosterPage() {
  const capabilities = Array.from({ length: 10 }, (_, i) => `<div class="capability-placeholder"><span class="mono">0${i + 1}</span><span>Capability details to be confirmed</span></div>`).join("");
  return `${pageHero("TabKey Roster Solution / workforce technology", "Run your team. Not your roster.", "A workforce rostering and management solution for teams. Product capabilities and current availability are being confirmed.")}<section class="roster-intro section-light section-pad"><div>${visual("roster", "Abstract workforce roster interface composition")}</div><div><span class="eyebrow">Meet the solution</span><h2>People, shifts and schedules.<br>One clearer picture<span class="accent">.</span></h2><p>TabKey Roster Solution is a workforce rostering and management solution within the TabKey ecosystem. Detailed product information will be published after capabilities are verified.</p><a class="button button--outline-dark" href="https://app.squareconnectgroup.com" target="_blank" rel="noreferrer">Visit the application ↗</a></div></section><section class="capabilities section-dark section-pad"><span class="eyebrow">Product capabilities / in review</span><h2>Built for your team.<br>Details coming into focus<span class="accent">.</span></h2><p class="lead">The ten capability areas below are placeholders until product functionality is confirmed.</p><div class="capability-grid">${capabilities}</div></section><section class="roster-audience section-light section-pad"><span class="eyebrow">Made for teams that keep things moving</span><h2>One workforce.<br>Different ways to work<span class="accent">.</span></h2><p>Target industries and confirmed employee and manager experiences will be added after product review.</p><div class="audience-lines"><span>EMPLOYEE EXPERIENCE <b>Details to be confirmed</b></span><span>MANAGER EXPERIENCE <b>Details to be confirmed</b></span><span>TARGET INDUSTRIES <b>Details to be confirmed</b></span></div></section><section class="faq section-dark section-pad"><div class="faq__intro"><span class="eyebrow">Product questions</span><h2>What to know<br>before you begin<span class="accent">.</span></h2></div><div class="accordion">${[["What is TabKey Roster Solution?", "A workforce rostering and management solution. Specific features are being confirmed."], ["What features are available?", "Product capabilities are under review and will be published once verified."], ["Who can use the solution?", "Supported user groups and industries are to be confirmed."], ["How do I access the application?", "Use the application link to visit app.squareconnectgroup.com. Product access and account requirements are managed there."]].map(([q, a], i) => `<details class="faq-item"><summary><span class="mono">0${i + 1}</span><span>${q}</span><span class="faq-plus" aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("")}</div></section><section class="final-cta section-light section-pad"><span class="eyebrow">TabKey Roster Solution</span><h2>Explore the application<span class="accent">.</span></h2><p>Product capabilities and access information are available through the application.</p><a class="button button--cyan" href="https://app.squareconnectgroup.com" target="_blank" rel="noreferrer">Access the application ↗</a></section>`;
}

function aboutPage() {
  const reasons = ["Creative thinking connected to technical execution.", "A joined-up view of brand, digital experience and business systems.", "Capabilities that span strategy, design and development.", "Practical conversations about your business and its real needs.", "An approach designed to keep evolving beyond launch."];
  return `${pageHero("About / our point of view", "Creative minds. Technical thinking. A connected vision.", "TabKey Digital brings creative and technical capabilities together to help businesses build a stronger digital presence.")}<section class="about-story section-light section-pad"><div class="about-story__art">${visual("about", "Abstract editorial visual about connected creative and technical thinking")}</div><div><span class="eyebrow">Our story</span><h2>A wider way to<br>think about digital<span class="accent">.</span></h2><p>We believe the best digital work does more than look right on screen. It connects a clear idea to useful experiences and the systems that support a business.</p><p>From our home in Brisbane, we bring creative thinking, technology and strategy together—so businesses can make their next move with intention.</p></div></section><section class="about-philosophy section-dark section-pad"><span class="eyebrow">Our philosophy</span><h2>We build the system,<br><span class="text-outline">not just the site.</span></h2><p>A website is one part of a much bigger picture: the identity around it, the people using it, the operations behind it and the opportunities still ahead.</p></section><section class="reasons section-light section-pad"><span class="eyebrow">Why TabKey Digital</span><h2>One team. A broader<br>point of view<span class="accent">.</span></h2><div class="reasons-list">${reasons.map((reason, i) => `<div><span class="mono">0${i + 1}</span><p>${reason}</p></div>`).join("")}</div></section><section class="process section-dark section-pad"><span class="eyebrow">How we work</span><h2>Four steps.<br>One shared direction<span class="accent">.</span></h2><div class="process-list">${[["01", "Discover & understand", "Learn about your business and the opportunity."], ["02", "Plan & strategise", "Agree on priorities, direction and scope."], ["03", "Design & develop", "Create and build with the right people and tools."], ["04", "Launch & optimise", "Go live, learn and continue to improve."]].map(([n, title, desc]) => `<article class="process-row"><span class="mono">${n}</span><h3>${title}</h3><p>${desc}</p><span aria-hidden="true">↘</span></article>`).join("")}</div></section><section class="location section-light section-pad"><div><span class="eyebrow">A local point of view</span><h2>Brisbane, Queensland<span class="accent">.</span></h2><p>1644 Logan Road, Mount Gravatt QLD 4122, Australia</p><a class="text-link text-link--dark" href="https://maps.google.com/?q=1644+Logan+Road+Mount+Gravatt+QLD+4122" target="_blank" rel="noreferrer">Find us on the map ↗</a></div>${visual("location", "Abstract map-inspired Brisbane composition")}</section><section class="final-cta section-dark section-pad"><span class="eyebrow">Let's get to know your project</span><h2>Good things start<br>with a conversation<span class="accent">.</span></h2>${cta()}</section>`;
}

function insightsPage() {
  const cards = insights.map((article, i) => `<article class="insight-card" data-category="${article.category}" data-search="${`${article.title} ${article.excerpt} ${article.category}`.toLowerCase()}"><a href="/insights/${article.slug}" class="insight-card__link"><div class="insight-card__art">${visual(`insight${i + 1}`, article.category)}</div><span class="eyebrow">${article.category}</span><h2>${article.title}</h2><p>${article.excerpt}</p><span class="mono">${article.date} · ${article.read}</span><span class="text-link text-link--dark">Read perspective ↗</span></a></article>`).join("");
  return `${pageHero("Insights / ideas in progress", "Ideas, perspectives and what’s next.", "Thoughtful notes on digital experiences, connected operations and the choices that shape what comes next.")}<section class="insights-tools section-light section-pad"><div><span class="eyebrow">Browse perspectives</span><h2>Find a fresh angle<span class="accent">.</span></h2></div><label class="search-field"><span class="sr-only">Search articles</span><input id="insights-search" type="search" placeholder="Search perspectives…" autocomplete="off"><span aria-hidden="true">⌕</span></label><div class="category-filters" role="group" aria-label="Filter articles by category">${categories.map((category, i) => `<button class="filter-chip ${i === 0 ? "is-selected" : ""}" type="button" data-filter="${category}" aria-pressed="${i === 0}">${category}</button>`).join("")}</div></section><section class="insights-grid section-light section-pad" id="insights-list">${cards}<p class="empty-state" hidden>No perspectives match that search. Try another phrase or category.</p></section><section class="final-cta section-dark section-pad"><span class="eyebrow">Have a question worth exploring?</span><h2>Let’s think it<br>through together<span class="accent">.</span></h2>${cta()}</section>`;
}

function articlePage(article) {
  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 3);
  return `${pageHero(`${article.category} / ${article.read}`, article.title, article.excerpt)}<article class="article-body section-light section-pad"><div class="article-content"><a class="text-link text-link--dark" href="/insights">← Back to Insights</a><p class="article-byline">${article.date} · ${article.read}</p>${article.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}<div class="article-share"><span class="eyebrow">Share this perspective</span><button class="button button--outline-dark" id="share-article" type="button">Copy link ↗</button><a class="text-link text-link--dark" href="https://wa.me/?text=${encodeURIComponent(`${article.title} — ${window.location.origin}/insights/${article.slug}`)}" target="_blank" rel="noreferrer">WhatsApp ↗</a><a class="text-link text-link--dark" href="mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`${window.location.origin}/insights/${article.slug}`)}">Email ↗</a><span id="share-feedback" role="status" aria-live="polite"></span></div></div></article><section class="related-insights section-dark section-pad"><span class="eyebrow">Keep exploring</span><h2>More perspectives<span class="accent">.</span></h2><div class="insights-grid">${related.map((item, i) => `<article class="insight-card"><a href="/insights/${item.slug}" class="insight-card__link"><div class="insight-card__art">${visual(`insight${i + 1}`, item.category)}</div><span class="eyebrow">${item.category}</span><h2>${item.title}</h2><p>${item.excerpt}</p><span class="text-link">Read perspective ↗</span></a></article>`).join("")}</div></section>`;
}

function contactPage() {
  const serviceOptions = services.map((service) => `<label class="checkbox-option"><input type="checkbox" name="services" value="${service.title}"><span>${service.title}</span></label>`).join("");
  return `${pageHero("Contact / start a conversation", "Every great project starts with a conversation.", "Tell us a little about your business and what you’re hoping to make possible. We’ll take it from there.")}<section class="contact-layout section-light section-pad"><div class="contact-details"><span class="eyebrow">Find your way to us</span><h2>Let’s make an<br>introduction<span class="accent">.</span></h2><a href="mailto:info@squareconnectgroup.com"><span class="mono">EMAIL</span>info@squareconnectgroup.com ↗</a><a href="https://wa.me/61425859901" target="_blank" rel="noreferrer"><span class="mono">WHATSAPP</span>+61 425 859 901 ↗</a><a href="https://maps.google.com/?q=1644+Logan+Road+Mount+Gravatt+QLD+4122" target="_blank" rel="noreferrer"><span class="mono">LOCATION</span>Mount Gravatt, Brisbane, Queensland ↗</a><p class="contact-note">Prefer email? Send us a note and we’ll reply at the address you provide.</p></div><form class="enquiry-form" id="enquiry-form"><span class="eyebrow">Project enquiry</span><p class="form-notice">This form prepares an email in your mail app. Your details are not sent until you review and send that email.</p><div class="form-grid"><label>Full name <span aria-hidden="true">*</span><input required name="name" autocomplete="name" maxlength="120"></label><label>Business name<input name="business" autocomplete="organization" maxlength="160"></label><label>Email address <span aria-hidden="true">*</span><input required type="email" name="email" autocomplete="email" maxlength="254"></label><label>Phone number<input type="tel" name="phone" autocomplete="tel" maxlength="40"></label><fieldset class="service-select"><legend>Services required <span class="mono">(select any)</span></legend><div class="checkbox-grid">${serviceOptions}</div></fieldset><label>Estimated budget<select name="budget"><option value="">Select a range</option><option>Under $5,000</option><option>$5,000–$15,000</option><option>$15,000–$50,000</option><option>$50,000+</option><option>Not sure yet</option></select></label><label>Project timeline<select name="timeline"><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Exploring options</option></select></label><label class="full-field">Tell us about your project <span aria-hidden="true">*</span><textarea required name="description" rows="5" maxlength="5000"></textarea></label><label class="consent full-field"><input type="checkbox" required name="privacy"><span>I agree that TabKey Digital may use these details to respond to my enquiry. See the <a href="/privacy">draft privacy notice</a>.</span></label><div class="honeypot" aria-hidden="true"><label>Leave this field empty<input tabindex="-1" autocomplete="off" name="website"></label></div><button class="button button--cyan full-field" type="submit">Prepare enquiry email <span aria-hidden="true">↗</span></button><p class="form-feedback full-field" id="form-feedback" role="status" aria-live="polite"></p></div></form></section>`;
}

function legalPage(slug) {
  const page = legalPages[slug];
  return `${pageHero("Legal / draft for review", page.title, page.intro, false)}<section class="legal-content section-light section-pad"><div class="legal-warning"><span class="eyebrow">Not final or legal advice</span><p>This draft placeholder is not an approved policy. Replace it with content reviewed and approved for TabKey Digital before publication.</p></div>${page.sections.map((section, i) => `<article><span class="mono">0${i + 1}</span><div><h2>${section}</h2><p>${i === 0 ? "This section requires review and approval before this page can be considered final." : "Content for this section has not yet been supplied. Add verified information after appropriate review."}</p></div></article>`).join("")}</section>`;
}

const routes = {
  "/": { title: "TabKey Digital — We build the system, not just the site.", render: home },
  "/services": { title: "Services — TabKey Digital", render: servicesPage },
  "/portfolio": { title: "Selected work — TabKey Digital", render: portfolioPage },
  "/systems": { title: "Connected systems — TabKey Digital", render: systemsPage },
  "/tabkey-roster-solution": { title: "TabKey Roster Solution — TabKey Digital", render: rosterPage },
  "/about": { title: "About — TabKey Digital", render: aboutPage },
  "/insights": { title: "Insights — TabKey Digital", render: insightsPage },
  "/contact": { title: "Contact — TabKey Digital", render: contactPage },
  "/privacy": { title: "Privacy Policy — TabKey Digital", render: () => legalPage("privacy") },
  "/terms": { title: "Terms of Service — TabKey Digital", render: () => legalPage("terms") },
  "/security": { title: "Security — TabKey Digital", render: () => legalPage("security") }
};

function render() {
  const path = currentPath();
  const articleMatch = path.startsWith("/insights/") ? insights.find((article) => path === `/insights/${article.slug}`) : null;
  const route = articleMatch ? { title: `${articleMatch.title} — Insights — TabKey Digital`, render: () => articlePage(articleMatch) } : routes[path];
  renderHeader();
  renderFooter();
  if (!route) {
    document.title = "Page not found — TabKey Digital";
    main.innerHTML = `<section class="not-found section-dark"><span class="eyebrow">404 / Wrong turn</span><h1>This page isn’t<br>part of the picture<span class="accent">.</span></h1><p>The page may have moved or the address might be incomplete.</p>${cta("/")}</section>`;
  } else {
    document.title = route.title;
    main.innerHTML = route.render();
  }
  const description = main.querySelector(".lead, .hero__intro, .not-found > p")?.textContent.trim();
  document.querySelector('meta[name="description"]')?.setAttribute("content", description || route?.title || "TabKey Digital — We build the system, not just the site.");
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description || "Creative technology, connected digital solutions and business growth. Brisbane, Australia.");
  bindInteractions();
  observeReveals();
}

function bindInteractions() {
  const toggle = document.querySelector(".menu-toggle");
  toggle?.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    document.querySelector(".primary-nav")?.classList.toggle("is-open", !expanded);
    document.body.classList.toggle("menu-open", !expanded);
  });
  document.querySelectorAll(".primary-nav a").forEach((anchor) => anchor.addEventListener("click", () => {
    document.querySelector(".primary-nav")?.classList.remove("is-open");
    document.querySelector(".menu-toggle")?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }));
  const form = document.querySelector("#enquiry-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const feedback = document.querySelector("#form-feedback");
    if (data.get("website")) {
      feedback.textContent = "We couldn’t prepare this enquiry. Please email us directly.";
      return;
    }
    const selected = data.getAll("services").join(", ") || "Not specified";
    const subject = `Project enquiry from ${data.get("name")}`;
    const body = [
      `Full name: ${data.get("name")}`,
      `Business: ${data.get("business") || "Not provided"}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Services: ${selected}`,
      `Budget: ${data.get("budget") || "Not specified"}`,
      `Timeline: ${data.get("timeline") || "Not specified"}`,
      "",
      "Project description:",
      data.get("description"),
      "",
      "Privacy consent: Yes"
    ].join("\n");
    const mailto = `mailto:info@squareconnectgroup.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent = "Your email app should open with the enquiry details. Review them and send the email to complete your enquiry.";
    window.location.href = mailto;
  });
  document.querySelector("#share-article")?.addEventListener("click", async () => {
    const feedback = document.querySelector("#share-feedback");
    try {
      await navigator.clipboard.writeText(window.location.href);
      feedback.textContent = "Link copied.";
    } catch {
      feedback.textContent = "Could not copy the link. Use the WhatsApp or email share option.";
    }
  });
  const chips = [...document.querySelectorAll(".filter-chip")];
  const search = document.querySelector("#insights-search");
  const applyFilter = () => {
    if (!chips.length) return;
    const category = document.querySelector(".filter-chip.is-selected")?.dataset.filter || "All";
    const query = search?.value.trim().toLowerCase() || "";
    let visible = 0;
    document.querySelectorAll(".insight-card").forEach((card) => {
      const matches = (category === "All" || card.dataset.category === category) && card.dataset.search.includes(query);
      card.hidden = !matches;
      if (matches) visible++;
    });
    const empty = document.querySelector(".empty-state");
    if (empty) empty.hidden = visible > 0;
  };
  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((item) => {
      const selected = item === chip;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    applyFilter();
  }));
  search?.addEventListener("input", applyFilter);
}

function observeReveals() {
  const targets = document.querySelectorAll(".service-row, .philosophy-item, .project-card, .process-row, .system-tile, .portfolio-case, .service-detail, .insight-card, .reasons-list > div");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((target) => {
    target.classList.add("reveal");
    observer.observe(target);
  });
}

document.addEventListener("click", (event) => {
  const anchor = event.target.closest("a");
  if (!anchor || anchor.target || anchor.origin !== window.location.origin || !anchor.pathname.startsWith("/")) return;
  if (anchor.pathname === currentPath() && anchor.hash) return;
  event.preventDefault();
  window.history.pushState({}, "", anchor.href);
  render();
  const headerOnScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", headerOnScroll, { passive: true });
  headerOnScroll();

  let pointerFrame = 0;
  window.addEventListener("pointermove", (event) => {
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      pointerFrame = 0;
    });
  }, { passive: true });
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
window.addEventListener("popstate", render);

render();
