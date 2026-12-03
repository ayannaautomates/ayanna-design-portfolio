export type Project = {
  slug: string;
  title: string;
  year: number;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  isConcept?: boolean;
};

export const projects: Project[] = [
  {
    slug: "supply-sa-vendor-assistant",
    title: "Supply SA Vendor Chatbot",
    year: 2026,
    category: "AI Chatbot",
    description:
      "A production AI chatbot that replaced a 30–45 minute manual certification walkthrough — zero hallucinated compliance answers.",
    longDescription:
      "Supply SA Vendor Assistant is a production AI chatbot built for a government certification agency. A deterministic rules engine computes document requirements; the AI only explains the result, grounded in real internal source material.",
    image: "/projects/supply-sa-vendor-assistant.png",
    tags: [
      "Claude API",
      "Node.js",
      "Express",
      "Render",
      "Vanilla JS",
      "WordPress",
      "GitHub",
    ],
    liveUrl: "https://supply-sa.org/",
    githubUrl: "https://github.com/ayannaautomates/supply-sa-bot",
  },
  {
    slug: "cmmc-level-2-documentation",
    title: "CMMC Level 2 Documentation System",
    year: 2026,
    category: "Compliance Operations",
    description:
      "110 control policies rebuilt against the official sources, 24 scoring errors fixed, plus the SSP, IRP, 13 SOPs, and 10 tested registers.",
    longDescription:
      "A CMMC Level 2 documentation system for a private defense contractor. All 110 control policies carry the official NIST SP 800-171 Rev. 2 requirement text and all 320 assessment objectives, checked against NIST SP 800-171A. The self-assessment crosswalk's SPRS values were corrected, and a System Security Plan, incident response plan, 13 SOPs, and 10 tested registers were added, all cross-linked in the client's SharePoint. Completed and handed off.",
    image: "/projects/cmmc-level-2-documentation.svg",
    tags: [
      "CMMC Level 2",
      "NIST SP 800-171",
      "SharePoint",
      "SSP",
      "POA&M",
      "DFARS 7012",
      "Claude",
      "Policy Writing",
      "SOPs",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "cold-email-personalizer",
    title: "Cold Email Personalizer",
    year: 2026,
    category: "Concept Build",
    description:
      "Tested against a real 270-lead list: every cold email draft grounded in the lead's own site copy, with zero invented details.",
    longDescription:
      "A lead-to-draft outbound system built in n8n. Every lead's site is scraped before the writing model sees the row, so the model connects real facts instead of guessing. An earlier version quietly fed the model its own scrape error as if it were page content; that was fixed at the root rather than papered over with better prompt wording. The pipeline deliberately stops at an Airtable review gate instead of connecting a sender.",
    image: "/projects/cold-email-personalizer.svg",
    tags: [
      "n8n",
      "Apify",
      "GPT-4.1-mini",
      "Airtable",
      "Google Sheets",
      "Web Scraping",
    ],
    liveUrl: "",
    githubUrl: "",
    isConcept: true,
  },
  {
    slug: "proposal-autopilot",
    title: "Proposal Autopilot",
    year: 2026,
    category: "Concept Build",
    description:
      "A finished discovery call becomes a branded PDF proposal, with nobody replaying the recording. 14 of 14 nodes passed end to end.",
    longDescription:
      "An n8n system that turns a discovery call into a delivered proposal. It matches the call in Fireflies by the client's email, hands the transcript to Claude for four drafted sections, then builds the branded HTML in a code node rather than a second AI call. That swap removed an entire category of failure at no added cost. PDF.co renders it and Gmail sends it.",
    image: "/projects/proposal-autopilot.svg",
    tags: [
      "n8n",
      "Claude API",
      "Airtable",
      "Fireflies",
      "PDF.co",
      "Gmail API",
    ],
    liveUrl: "",
    githubUrl: "",
    isConcept: true,
  },
  {
    slug: "document-knowledge-assistant",
    title: "Document Knowledge Assistant",
    year: 2026,
    category: "Concept Build",
    description:
      "A retrieval assistant over a company's own documents: two-stage search with a reranking pass, answering only from the source material.",
    longDescription:
      "A concept build that turns a pile of contracts, manuals, policies, and transcripts into something a person can simply ask. Files dropped in a watched folder are chunked, embedded, and stored in Supabase with pgvector. A question pulls a wide set of candidate passages, a reranker re-scores them for precision, and the model answers strictly from what came back, saying plainly when the answer is not in the material.",
    image: "/projects/document-knowledge-assistant.svg",
    tags: [
      "n8n",
      "Supabase",
      "pgvector",
      "OpenAI Embeddings",
      "Cohere Rerank",
      "RAG",
    ],
    liveUrl: "",
    githubUrl: "",
    isConcept: true,
  },
  {
    slug: "aspell-services",
    title: "Aspell Services",
    year: 2026,
    category: "Web Design",
    description:
      "A new website for a service-disabled veteran-owned project management firm, moved off WordPress and swapped live with all 29 old addresses still landing.",
    longDescription:
      "Aspell Services is a service-disabled veteran-owned firm in San Antonio that places project managers and IT professionals with government agencies and companies. Its old WordPress site listed services and certifications without showing a buyer why to choose the firm. The new site leads with the people, puts every service on one grid, gives the federal, state and local certifications their own section, and keeps four client reviews word for word. The owner picked the direction and sent three rounds of edits through a feedback portal. It is built in Next.js on a Cloudflare Worker in the client's own account, loads no third-party scripts, and sends six security headers on every response. Every old address redirects to its closest new page, and the cutover left the firm's email untouched.",
    image: "/projects/aspell-services.png",
    tags: [
      "Next.js",
      "TypeScript",
      "Cloudflare Workers",
      "Content Security Policy",
      "Redirects",
    ],
    liveUrl: "https://www.aspell.com/",
    githubUrl: "",
  },
  {
    slug: "we-haul-it-all",
    title: "We Haul It All",
    year: 2026,
    category: "Web Design",
    description:
      "A brand new site for a veteran-owned delivery and hauling company in Tampa Bay that had 57 five-star Google reviews and no working website.",
    longDescription:
      "We Haul It All is a veteran-owned company in Tampa Bay, run by Cameron Hall, that moves equipment, materials and deliveries for homes and businesses and also handles relocation and junk removal. Its old domain pointed at nothing, so the reviews led nowhere. The new site was built from scratch in 13 days, starting from three clickable homepage directions Cameron chose between on his own phone. It leads with delivery: a truck crosses a bridge as you scroll, and services are laid out as six lanes, including courier and medical supply runs. Five customer reviews are quoted word for word, and veteran-owned shows up as a single dog tag on a chain. The site is hand-coded and runs on a Cloudflare Worker on the owner's own account. Quote requests are emailed to him through Resend from a business address on his domain, and every page passed an automated WCAG 2.1 A and AA scan with zero violations.",
    image: "/projects/we-haul-it-all.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Cloudflare Workers",
      "Resend",
      "Email Routing",
      "Search Console",
      "WCAG 2.1 AA",
    ],
    liveUrl: "https://wehaulitall-usa.com/",
    githubUrl: "",
  },
  {
    slug: "ai-for-girls-enterprise",
    title: "AI for Girls Enterprise",
    year: 2026,
    category: "Web Design",
    description:
      "A pro bono Wix Headless rebuild for a nonprofit that teaches girls AI and business, with 823 pieces of copy the founder edits herself.",
    longDescription:
      "AI for Girls Enterprise teaches girls AI and business, from kindergarten through college, and runs a $1,000 annual scholarship. Its old Wix site had two menu links that went nowhere and a community sign-up younger girls could not join. The new site is custom code in Astro on Wix Headless, migrated onto the founder's own Wix site so her plan, domain, contacts and form history stayed put. Every headline, paragraph, button, link and photo is a row she edits in the Wix CMS, workshops and press mentions are lists she updates herself, and a printables shop turns itself on when she adds her first product. Every old address forwards to the right new page, and the pages passed WCAG 2.2 AA scans on desktop and phone with no violations. First design directions to launch took 18 days.",
    image: "/projects/ai-for-girls-enterprise.png",
    tags: [
      "Astro",
      "Wix Headless",
      "Wix CMS",
      "Wix Forms",
      "Wix Stores",
      "WCAG 2.2 AA",
      "Schema.org",
    ],
    liveUrl: "https://www.aiforgirlsenterprise.org/",
    githubUrl: "",
  },
  {
    slug: "reading-with-mrs-richardson",
    title: "Reading With Mrs. Richardson",
    year: 2026,
    category: "Web Design",
    description:
      "A pro bono, custom-coded site for a Memphis literacy nonprofit, built on Wix Headless so the founder still edits the whole site from her Wix dashboard.",
    longDescription:
      "Reading With Mrs. Richardson is a Memphis literacy nonprofit that helps students in grades 5 to 8 become strong readers through small-group lessons, new books by diverse authors, and the history of their own city. The old Wix site packed tutoring, two programs, a workbook, and dozens of partner logos onto a few long pages. The new site is custom code in Astro on Wix Headless, so each program has its own page while the content stays in Wix. Every word and photo is a row the founder can edit, events and partners are lists she updates herself, and past events leave the homepage on their own. All 20 blog posts came across, old links forward to their new addresses, and ten pages passed a WCAG 2.1 AA scan on desktop and phone with no violations.",
    image: "/projects/reading-with-mrs-richardson.png",
    tags: [
      "Astro",
      "Wix Headless",
      "Wix CMS",
      "Wix Blog",
      "Wix Forms",
      "Wix Automations",
      "WCAG 2.1 AA",
      "Schema.org",
    ],
    liveUrl: "https://www.readingwithmrsrichardson.org/",
    githubUrl: "",
  },
  {
    slug: "casa-chocolates",
    title: "Casa Chocolates",
    year: 2026,
    category: "Web Design",
    description:
      "A bean-to-bar chocolate shop's website wired to Square: live prices and stock, Square checkout, and a phone page for stock and shipping.",
    longDescription:
      "Casa Chocolates is a veteran-owned bean-to-bar chocolate shop in San Antonio. Derik Swee makes and sells every bar himself, so the new site runs on the Square account he already uses. Prices and stock load live from his catalog, and checkout hands off to Square for payment and sales tax. A private phone page lets him add a new batch, recount the shelf, or switch shipping off for the summer heat. The domain moved to Cloudflare with his Microsoft 365 email untouched, every old store link redirects, and every page passed an accessibility scan on desktop and phone.",
    image: "/projects/casa-chocolates.png",
    tags: [
      "HTML",
      "CSS",
      "Vanilla JS",
      "Cloudflare Workers",
      "Workers KV",
      "Square API",
      "FormSubmit",
      "WCAG 2.1 AA",
      "Schema.org",
    ],
    liveUrl: "https://casachocolates.com/",
    githubUrl: "",
  },
  {
    slug: "hva-resource-center",
    title: "HVA State Representative Resource Center",
    year: 2026,
    category: "Web Design",
    description:
      "A private resource center for Handicapped Veterans Association's three-state pilot, where five roles each see only their own documents, verified by 202 automated access checks.",
    longDescription:
      "Handicapped Veterans Association is piloting a state program in Kentucky, North Carolina and Illinois, and everyone in it needs the same playbook without seeing another state's working files. Pro bono through Taproot Foundation, I built it from scratch in about 3 hours as a WordPress plugin: five roles, per-person state and category access, files stored outside the website and served only after a permission check, versioned documents that can be archived but never deleted, an approval flow for state submissions, and an activity log. HVA's team preferred not to share server access, so it shipped as one plugin file their CTO installed. Taproot Foundation values the work at $660.",
    image: "/projects/hva-resource-center.png",
    tags: [
      "WordPress",
      "PHP",
      "MySQL",
      "Custom Plugin",
      "Role-Based Access",
      "Python Test Suite",
      "Taproot Foundation",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "candid-expressions",
    title: "canDID Expressions",
    year: 2026,
    category: "Web Design",
    description:
      "A pro bono WordPress site for a peer-led creative community for adults living with dissociation, built calm on purpose and run by its founder from a nine-button dashboard.",
    longDescription:
      "canDID Expressions is a peer-led 501(c)(3) where adults living with dissociative identity disorder and other forms of trauma-based dissociation connect through writing and the expressive arts. The founder's brief was one line: for people with a history of trauma, predictability is safety. The new site is a fresh WordPress build on Divi 5 that reads calm and stays consistent from page to page, with the whole picture first and depth for those who want it. The founder runs it herself. Everything she updates, from groups to the monthly prompts, has its own simple form, and groups drop off the homepage the day after their last meeting. All 27 of her forms came across, with payment settings rebuilt on the 16 that take money, and all 60 addresses from the old site still land on the right page. All 51 pages passed an accessibility scan on desktop and on a phone before launch.",
    image: "/projects/candid-expressions.png",
    tags: [
      "WordPress",
      "Divi 5",
      "ACF",
      "Custom Post Types",
      "Gravity Forms",
      "Stripe",
      "Mailchimp",
      "Python",
      "WCAG 2.1 AA",
    ],
    liveUrl: "https://candidexpressions.org/",
    githubUrl: "",
  },
  {
    slug: "supply-sa-website",
    title: "Supply SA Website",
    year: 2026,
    category: "Web Design",
    description:
      "An eleven-page WordPress rebuild for a San Antonio procurement nonprofit, swapped live with every old link intact and a 102 MB autoplay video gone from every page.",
    longDescription:
      "Supply SA helps small, local, and veteran-owned businesses in San Antonio get certified and compete for public contracts. Its WordPress site had drifted page by page: a 4K video autoplaying behind nearly every hero, brand teal used as text at contrast ratios as low as 2.59:1, a team page carrying 26 H1s, blog dates in day-month order on a Texas site, and contact buttons pointing at a page that returned a 404. All eleven pages were rebuilt from code-generated Elementor layouts, checked for contrast and heading structure before they shipped, and copied into the existing pages so every address, menu link, and search result kept working. Team, board, meeting, blog, partner portal, and event listings now read straight from WordPress, so staff publish once and the page updates itself.",
    image: "/projects/supply-sa-website.png",
    tags: [
      "WordPress",
      "Elementor",
      "ACF",
      "Custom Post Types",
      "Python",
      "WCAG 2.1 AA",
      "WPCode",
    ],
    liveUrl: "https://supply-sa.org/",
    githubUrl: "",
  },
  {
    slug: "philly-peace-in-progress",
    title: "Philly Peace in Progress",
    year: 2026,
    category: "Pro Bono",
    description:
      "40 social posts written, designed, and scheduled to carry a West Philly youth nonprofit through the holidays, plus a reusable calendar for what comes next.",
    longDescription:
      "Philly Peace in Progress teaches young people in West Philadelphia, ages 10 to 25, who have been impacted by trauma how to resolve conflict and build resilience. Their channel was active, but the holidays were coming and a small team had no hours to keep it fed. Through Catchafire, 40 posts built around their programs were written, designed, and scheduled to run through the season, with Canva templates, ChatGPT-assisted caption drafting, and a reusable Google Sheets content calendar so the team can keep publishing on their own.",
    image: "/projects/philly-peace-in-progress.png",
    tags: [
      "Canva",
      "ChatGPT",
      "Google Sheets",
      "Social Scheduling",
      "Catchafire",
    ],
    liveUrl: "https://phillypeaceinprogress.org",
    githubUrl: "",
  },
  {
    slug: "empower-north-end",
    title: "Empower North End CRM",
    year: 2026,
    category: "Pro Bono",
    description:
      "A pro bono Monday.com CRM rebuilt around one record per person, with about 80 forms cut to 17 bilingual ones that link each submission to the right contact.",
    longDescription:
      "Empower North End runs financial education, commercial kitchens, small business coaching, workforce readiness and volunteer programs, and each one had grown its own boards and forms in Monday.com. The same person could live on five boards with no shared history. Through Catchafire, the CRM was rebuilt in a sandbox around one Contacts record per person and one Interactions log of every touchpoint. About 80 forms became 17 bilingual English and Spanish forms that link each submission to the right contact by email, and automations log attendance and business milestones so donor numbers count only people who actually showed up.",
    image: "/projects/empower-north-end.svg",
    tags: [
      "Monday.com",
      "monday WorkForms",
      "monday Automations",
      "Dashboards",
      "CRM Design",
      "Bilingual EN/ES",
      "Catchafire",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "master-color-salon",
    title: "Master Color Beauty Salon",
    year: 2026,
    category: "Web Design",
    description:
      "A bilingual salon site built around the one question the owner answers all day: why does lightened hair turn brassy, and why does fixing it cost $250.",
    longDescription:
      "Master Color Beauty Salon is a three-page site for a color-correction salon inside Rolling Oaks Mall in San Antonio, owned by a master colorist with 25 years behind the chair. Every string on the site exists in English and Spanish and switches without a page reload. The signature section is a lift scale: levels one through ten, plus the band of underlying pigment that runs red to orange to gold to yellow, laid out as real swatches to explain why brass happens and why undoing it takes four hours. It answers the highest-intent question in the niche and justifies the price before anyone asks. The site ships with no frameworks, no analytics, and no tracking of any kind, under a content security policy with no unsafe-inline.",
    image: "/projects/master-color-salon.png",
    tags: [
      "HTML",
      "CSS",
      "Vanilla JS",
      "Bilingual EN/ES",
      "Content Security Policy",
      "Schema.org LocalBusiness",
      "Cloudflare Pages",
      "Booksy",
    ],
    liveUrl: "https://mastercolorbeautysalon.co/",
    githubUrl: "",
  },
  {
    slug: "lets-ask-spirit",
    title: "Let's Ask Spirit",
    year: 2026,
    category: "Web Design",
    description:
      "A Wix site rebuilt by hand for a grief-adjacent practice, audited to WCAG 2.1 AA and shipped with a strict content security policy and no trackers of any kind.",
    longDescription:
      "Let's Ask Spirit is a seven-page website for Michael Edsel, an evidential psychic medium in rural Virginia. The homepage opens on a doorway that swings wide as you scroll, drawn frame by frame on a canvas with no framework behind it. Under that, the parts nobody photographs: every Level A and AA accessibility barrier found and closed before launch, a homepage cut from 11.2 MB to 4.8 MB, a content security policy with no unsafe-inline, and a site that sets no tracking cookies and loads no analytics at all. People arrive here after a death. The site is built to be quiet, fast, and private for them.",
    image: "/projects/lets-ask-spirit.png",
    tags: [
      "HTML",
      "CSS",
      "Vanilla JS",
      "Canvas API",
      "WCAG 2.1 AA",
      "Content Security Policy",
      "Netlify",
      "FormSubmit",
      "Schema.org",
    ],
    liveUrl: "https://www.letsaskspirit.com/",
    githubUrl: "",
  },
  {
    slug: "marigold-medium",
    title: "Marigold Medium + Healing",
    year: 2026,
    category: "Web Design",
    description:
      "A rented Wix template replaced with a hand-coded site the client owns outright, fronted by a 301-frame film that plays on scroll.",
    longDescription:
      "Marigold Medium + Healing is a 10-page website built from scratch for Jen-L Morris, a certified psychic-medium and licensed massage therapist in Littleton, Colorado. The homepage opens on a continuous film that scrubs frame by frame against the scroll, drawn on a canvas element with no framework and no third-party JavaScript. The domain, the repository, and the source code all sit in the client's name.",
    image: "/projects/marigold-medium.png",
    tags: [
      "HTML",
      "CSS",
      "Vanilla JS",
      "Canvas API",
      "Higgsfield Seedance",
      "Porkbun Static Hosting",
      "GitHub",
      "FormSubmit",
    ],
    liveUrl: "https://jenlmorris.com/",
    githubUrl: "",
  },
  {
    slug: "rental-portfolio-ops-dashboard",
    title: "Rental Portfolio Ops Dashboard",
    year: 2026,
    category: "Concept Build",
    description:
      "A concept build: an Airtable-backed operations dashboard for small rental portfolios, deployed on Bolt — reclaiming an estimated 6 hrs/week from manual tracking.",
    longDescription:
      "Rental Portfolio Ops Dashboard is a self-initiated concept build for small property managers and rental arbitrage operators. A single relational Airtable base (Properties, Units, Applicants, Leases, Payments, Maintenance Requests) replaces six disconnected spreadsheets, with formula fields computing lease timelines, late payments, and maintenance turnaround automatically. A Bolt-hosted dashboard reads live from Airtable as the presentation layer, surfacing occupancy, applicant funnel, revenue vs. target, and renewal risk in one view.",
    image: "/projects/rental-portfolio-ops-dashboard.png",
    tags: ["Airtable", "Bolt", "Relational Data Modeling", "Dashboard Design"],
    liveUrl: "https://ai-airtable-dashboar-sx6b.bolt.host/",
    githubUrl: "",
    isConcept: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
