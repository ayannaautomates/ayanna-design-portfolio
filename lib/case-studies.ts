export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudyQuote = {
  text: string;
  attribution: string;
};

export type CaseStudyPhase = {
  id: string;
  step: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type CaseStudyImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  meta: Array<{ label: string; value: string }>;
  stats: CaseStudyStat[];
  testimonial?: CaseStudyQuote;
  phases: CaseStudyPhase[];
  gallery?: CaseStudyImage[];
  isConcept?: boolean;
  conceptNote?: string;
};

export const supplySaCaseStudy: CaseStudy = {
  slug: "supply-sa-vendor-assistant",
  title: "Supply SA Vendor Chatbot",
  subtitle:
    "How Supply SA replaced a 30–45 minute manual certification walkthrough with a production AI chatbot — without introducing a single hallucinated answer.",
  meta: [
    { label: "Sector", value: "Nonprofit / Government Agency" },
    { label: "Team Size", value: "7" },
    { label: "Location", value: "San Antonio, TX" },
    { label: "Established", value: "2025" },
    { label: "Core Features", value: "AI Chatbot, Deterministic Rules Engine" },
    { label: "Status", value: "Live in Production" },
  ],
  stats: [
    {
      value: "7–11",
      label: "Screens replacing a 30–40 step process",
    },
    {
      value: "34 hrs/mo",
      label: "Specialist time freed",
    },
    {
      value: "~$11.5–12K",
      label: "Annual staff capacity value",
    },
  ],
  testimonial: {
    text: "This is AMAZING!",
    attribution: "Melanie M., Executive Director, Supply SA",
  },
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Supply SA partnered with Soulwire Studio to eliminate a costly bottleneck in its vendor certification process: every applicant's first step was a live, one-on-one walkthrough with a staff specialist, just to learn which of 40+ possible documents applied to their situation. At 10–15 vendors a week and 30–45 minutes per walkthrough, that bottleneck was consuming roughly 34 hours of specialist time every month — confirmed by Supply SA staff — time that didn't require specialist judgment, only correctly-sequenced information.",
        "The solution was a production AI chatbot, live on supply-sa.org, that runs the same walkthrough automatically, around the clock. The result: a 30–40 step manual process compressed into a 7–11 screen guided flow, zero hallucinated compliance answers, and no added headcount.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Vendor certification document requirements aren't one-size-fits-all. What a vendor needs to submit depends on a web of interacting factors: new application vs. renewal, which certification(s) they're pursuing, entity structure (sole proprietor, partnership, corporation, LLC), industry, jurisdiction, ownership structure, and more. A construction LLC seeking MBE and VBE certification needs a meaningfully different document set than a sole-proprietor consultant renewing an SBE.",
        "Supply SA didn't need a chatbot that could talk. They needed one that could be trusted with a compliance-critical conversation, every single time.",
      ],
      bullets: [
        "Every first-time vendor needing live staff time just to learn what applied to them, before they'd even started gathering documents",
        "An earlier no-code prototype (Voiceflow) hitting a credit-cost wall — a naive one-question-per-document design would have run 30–40 screens per vendor, and per-conversation platform credits made that expensive to scale",
        "A worse failure mode than slowness: an LLM improvising or hallucinating which documents a vendor needs, or fabricating why a document is required, actively misleading vendors applying for a real government certification",
      ],
    },
    {
      id: "vision",
      step: "03",
      title: "The Vision",
      paragraphs: [
        "The goal was specific and uncompromising: replicate the judgment of a trained Certification Navigator, on demand, at zero marginal cost per conversation — without the system ever inventing a requirement, fabricating a reason, or overstepping into a determination that belongs to certification staff.",
      ],
      bullets: [
        "Compute exactly which documents apply to a given vendor's profile, with zero room for improvisation",
        "Explain why each document is required, grounded in real internal guidance — not the model's general knowledge",
        "Correctly distinguish certification (what Supply SA does) from contracting (what vendors separately register for elsewhere)",
        "Escalate cleanly to real staff for eligibility judgment calls and anything outside its scope",
        "Run continuously in production, not just survive a demo",
      ],
    },
    {
      id: "solution",
      step: "04",
      title: "The Solution",
      paragraphs: [
        "The central architectural decision: certification requirements are never decided by the language model. A branching rules engine — plain code, not a prompt — takes a vendor's profile and computes exactly which document groups apply. The model's only job is narrating that computed result conversationally. It cannot invent, omit, or guess at a requirement.",
        "This was not a demo bot. It was built to run continuously in a real, revenue- and compliance-relevant environment from day one.",
      ],
      bullets: [
        "Claude API (Haiku 4.5) for cost-optimized, high-volume conversational responses",
        "A deterministic JavaScript rules engine for all compliance-critical logic",
        "A dedicated knowledge-grounding layer sourced from three real internal documents: a 93-rule, 46-document-type validation workbook, the internal Certification Navigation SOP, and the live Supply SA FAQ page",
        "A Node.js/Express backend on Render, with a vanilla HTML/CSS/JS frontend embedded directly into the Supply SA WordPress site",
        "A live hallucination caught and root-caused — grounding architecture rebuilt so every “why” answer pulls from real source material",
        "A silent substring-matching bug caught in testing before it reached vendors",
        "Certification vs. contracting distinction scoped correctly in the bot's persona",
      ],
    },
    {
      id: "how-it-works",
      step: "05",
      title: "How It Works",
      paragraphs: [
        "Every vendor who opens the “Check Certification Readiness” flow is walked through profile questions — application type, certification sought, entity structure, industry, jurisdiction, ownership split — that branch automatically into only the document groups relevant to them, typically 7–11 screens instead of one per document. The flow ends in a tailored ready/missing summary. Renewals short-circuit into a separate, correct 6-item checklist instead of running the full new-applicant flow.",
        "When a vendor asks a free-text “why” question — why is this document required, what does it need to show — that question is matched against the grounded knowledge layer before the model responds, with an explicit instruction not to answer from anything outside that real text. Low-confidence answers, eligibility judgment calls, and any request to speak with staff route to a real handoff: a support email and the live Meet the Team page. No dead ends.",
      ],
    },
    {
      id: "results",
      step: "06",
      title: "Measurable Results",
      bullets: [
        "~34 hours of specialist time freed per month (10–15 vendors/week × 30–45 min/walkthrough, confirmed by Supply SA staff) — roughly $1,000/month, ~$11,500–12,000/year in staff capacity, redirected from repetitive walkthroughs to higher-value work.",
        "30–40 steps reduced to 7–11 screens, branching automatically based on the vendor's actual profile instead of running a fixed script.",
        "Fractions of a cent per conversation, with zero platform fee — the entire AI cost is metered Claude API token usage.",
        "Zero hallucinated compliance answers after the grounding architecture was rebuilt — every “why” answer traces to real internal source material.",
        "Live in production on supply-sa.org, available to every vendor visiting the site, with a built-in escalation path for anything outside the bot's scope.",
      ],
    },
    {
      id: "impact",
      step: "07",
      title: "Business Impact",
      paragraphs: [
        "What changed wasn't just call volume off a specialist's desk — it was the shape of their job. Routine, repetitive walkthroughs that consumed roughly a third of a specialist's week now run unattended, correctly, every time. The specialist time freed up goes toward the parts of the job that actually require a trained human: eligibility judgment calls, complex edge cases, and the relationship-building work of helping vendors succeed.",
        "For Supply SA, the certification process no longer scales linearly with staff headcount. A vendor at midnight gets the same correct, grounded answer a vendor gets at 10am on a Tuesday.",
      ],
    },
    {
      id: "why-it-matters",
      step: "08",
      title: "Why This Matters",
      paragraphs: [
        "For any organization whose value depends on correctly explaining a complex, rules-bound process — certification bodies, licensing boards, compliance-heavy services — the lesson generalizes: AI doesn't earn trust by being clever. It earns trust by being constrained. The parts of a system where being wrong has real consequences should run as auditable code with no model inference involved. The parts where natural language genuinely helps — explaining, reassuring, routing — are exactly where to point the AI, and nowhere else.",
        "This isn't a FAQ bot, and it isn't a demo. It's a production system handling a compliance-critical conversation correctly, at scale, with a documented track record of catching and fixing its own failure modes before they reached a vendor. Supply SA didn't just add a chatbot. They removed a staffing bottleneck — without trading away the accuracy their certification process depends on.",
      ],
    },
  ],
};

export const rentalOpsCaseStudy: CaseStudy = {
  slug: "rental-portfolio-ops-dashboard",
  title: "Rental Portfolio Ops Dashboard",
  subtitle:
    "A concept build: how a single relational Airtable base and a live Bolt dashboard could replace six disconnected spreadsheets for a small rental portfolio operator.",
  isConcept: true,
  conceptNote:
    "This was built as a self-initiated demonstration of the workflow pattern for small property managers and rental arbitrage operators. It is not attached to a paying client, and the metrics below are modeled estimates rather than confirmed results — the assumptions behind each number are stated explicitly so they can be verified or adjusted.",
  meta: [
    { label: "Sector", value: "Concept: Property Management" },
    { label: "Portfolio Size", value: "3–5 properties, 7–10 units (modeled)" },
    { label: "Location", value: "Hypothetical — portable to any market" },
    { label: "Built", value: "2026" },
    { label: "Core Features", value: "Relational Data Layer, Live Dashboard" },
    { label: "Status", value: "Concept Build — Live Demo" },
  ],
  stats: [
    {
      value: "~6 hrs/wk",
      label: "reclaimed from manual tracking & reporting (modeled)",
    },
    {
      value: "~310 hrs/yr",
      label: "redirected toward higher-value work (modeled)",
    },
    {
      value: "Zero",
      label: "duplicate data entry between database and dashboard",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Small rental portfolio operators — typically 3–5 properties, 5–10 units — usually run occupancy tracking, applicant screening, lease management, rent collection, and maintenance requests across a patchwork of spreadsheets, texts, and sticky notes. None of it lives in one place, so answering a basic question like \"which leases are expiring soon?\" means manually cross-referencing multiple sources.",
        "This concept build replaces that patchwork with a single relational Airtable base and a live, read-only dashboard hosted on Bolt. At an assumed 7–10 hours a week spent on manual tracking and reporting, the modeled result is roughly 6 hours a week reclaimed — about 310 hours a year redirected toward sourcing units, tenant relationships, or owner communication instead of spreadsheet reconciliation.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The real cost of a spreadsheet-and-sticky-notes system isn't just the time spent compiling information for an owner update — it's the risk of missing something important, like a lease renewal deadline or a payment that's gone quiet, because nothing surfaces it automatically.",
      ],
      bullets: [
        "Occupancy, applicants, leases, payments, and maintenance tracked across disconnected spreadsheets, texts, and notes",
        "Every owner update or status check requires manually cross-referencing multiple sources",
        "No automatic surfacing of at-risk items — expiring leases, late payments — until someone goes looking",
        "An estimated 7–10 hours a week spent on manual tracking and reporting at this portfolio scale",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "A single relational data layer instead of six disconnected spreadsheets. The foundation is an Airtable base with six linked tables — Properties, Units, Applicants, Leases, Payments, and Maintenance Requests — so a unit's status, its current lease, its payment history, and any open maintenance requests are all one click apart instead of living in separate files.",
        "Formula fields do the calculating instead of the person. Rather than manually figuring out how many days are left on a lease or how late a payment came in, three formula fields — Days Until Lease End, Days Late, and Turnaround Days — compute those automatically from the raw dates already being entered. The person keeps entering the same dates they always would; they just stop doing the subtraction by hand.",
        "Bolt as the presentation layer, not the source of truth. The Airtable base is the single source of truth; the Bolt-hosted dashboard reads from it live rather than duplicating data. That separation means the underlying data structure can be reused for other interfaces later — a client portal, a mobile view — without rebuilding the data model.",
        "Applicant stage as a first-class field, not a note. Applicant status is tracked as a structured single-select field (Inquiry → Screening → Approved → Denied → Leased) rather than freeform notes, which is what makes a funnel visualization possible on the dashboard side — a small schema decision that unlocks a specific reporting capability downstream.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Data layer: Airtable base — 6 linked tables (Properties, Units, Applicants, Leases, Payments, Maintenance Requests)",
        "Computed fields: Airtable formula fields (Days Until Lease End, Days Late, Turnaround Days)",
        "Presentation layer: dashboard hosted on Bolt, reading live from Airtable",
        "Relationships: Units → Properties, Applicants/Leases → Units, Payments → Leases, Maintenance → Units",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Modeled Results",
      paragraphs: [
        "As a concept build, these are modeled estimates based on the stated assumptions above — not confirmed client results.",
      ],
      bullets: [
        "~6 hrs/week reclaimed from manual tracking and reporting, based on a 3–5 property / 7–10 unit portfolio (assumes the dashboard removes the compilation and reporting layer, not raw data entry)",
        "~26 hrs/month, ~310 hrs/year redirected toward higher-value work — sourcing new units, tenant relationships, or owner communication — rather than spreadsheet reconciliation",
        "One live view for occupancy rate, applicant funnel, revenue vs. target rent, lease renewals at risk, maintenance turnaround, and late-payment rate — replacing five or six separate manual pulls",
        "Zero duplicate data entry between the operational database and the reporting layer, since the dashboard reads directly from Airtable",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "For small operators, the barrier to a real operations system usually isn't willingness — it's the perceived cost of building one. This concept demonstrates that a relational data layer plus a lightweight live dashboard can be assembled quickly, without a custom backend, by making a few deliberate schema decisions upfront: link tables instead of duplicating data, compute derived fields instead of tracking them by hand, and keep a single source of truth even when there are multiple ways to view it.",
        "The same pattern generalizes past rental portfolios to any small operation running on scattered spreadsheets: the fix usually isn't more software, it's one well-modeled data layer with a live view on top of it.",
      ],
    },
  ],
};

export const marigoldMediumCaseStudy: CaseStudy = {
  slug: "marigold-medium",
  title: "Marigold Medium + Healing",
  subtitle:
    "How a solo practitioner moved off a rented Wix template onto a hand-coded, 10-page site she owns outright, with a 301-frame film that plays against the scroll and not a single third-party JavaScript library.",
  meta: [
    { label: "Client", value: "Jen-L Morris, Marigold Medium + Healing" },
    { label: "Sector", value: "Wellness / Solo Practitioner" },
    { label: "Team Size", value: "1" },
    { label: "Location", value: "Littleton, CO" },
    { label: "Core Features", value: "Scroll-Driven Film Homepage, 10-Page Static Site" },
    { label: "Status", value: "Live at jenlmorris.com" },
  ],
  stats: [
    {
      value: "301",
      label: "film frames scrubbed against the scroll on the homepage",
    },
    {
      value: "0",
      label: "JavaScript frameworks or third-party libraries shipped",
    },
    {
      value: "10",
      label: "pages hand-built to replace a rented template",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Jen-L Morris is a certified psychic-medium and licensed massage therapist working out of Littleton, Colorado. Her practice sat on a Wix template: fine for getting online, but a site she rented rather than owned, on a platform that decided what her homepage could do.",
        "The rebuild is a 10-page static site written by hand. The homepage opens on a continuous film that runs frame by frame against the scroll, plays once, and never replays. Everything ships as HTML, CSS, and vanilla JavaScript, with the domain, repository, and source code transferred into the client's own accounts at handoff.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The work of a medium is hard to explain in a paragraph. What it needs is a feeling, established before anyone reads a word. A template builder cannot deliver that, because the interesting part of the page is the part the template will not let you touch.",
      ],
      bullets: [
        "The site lived on a rented platform, so the practice did not own its own storefront",
        "Template constraints ruled out the one thing the brand most needed: a genuinely cinematic opening",
        "Platform page weight and third-party scripts sat outside the practitioner's control",
        "Moving off later meant a domain, DNS, and hosting migration nobody had scoped",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Build the feeling first, then hang the site on it. The concept was one unbroken shot called The Marigold Path: a dusk marigold field, a dive into a single bloom, a petal veil, a candle flame, a reading table. Footage was generated and mastered at 1080p, then exported to 301 stills so the browser could scrub it like film rather than play it like video.",
        "Play once, then get out of the way. An early build tied the film to the scrollbar in both directions, which made the homepage feel like a toy. The shipped version plays the film one time on the first scroll, lands the visitor in the content, and returns to the still field hero if they scroll back up. It never replays.",
        "Never freeze the frame. A draft paused the film dead on each line of text so it could be read. The client's note was that the stopping broke the spell, so the timeline was rebuilt to glide quickly between beats and crawl slowly through each one. The film always moves, and the text still holds long enough to read.",
        "No frameworks, on purpose. Nothing on the page comes from a CDN or a package. A solo practitioner should not inherit a dependency tree she has no way to maintain, and a site with no build step is a site that still works in five years.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Homepage film: 301 stills drawn to a canvas element, advanced by a scroll-driven timeline in vanilla JavaScript",
        "Progressive reveal: the page unlocks after buffering the first 24 frames and streams the remaining frames in the background, falling back to the nearest loaded frame while drawing",
        "Pages: 10 hand-written HTML documents sharing one CSS custom-property token set for color, type, and spacing",
        "Type: Fraunces for headings, Jost for body, Pinyon Script for the name lockup",
        "Contact: FormSubmit posting to the practice inbox; booking hands off to her existing Vagaro scheduler",
        "Hosting: Porkbun static hosting, auto-publishing on every push from the client's own GitHub repository",
      ],
    },
    {
      id: "shipped",
      step: "05",
      title: "What Shipped",
      bullets: [
        "A play-once film homepage with a skip control, a still hero to return to, and no replay on back-scroll",
        "Nine content pages covering offerings, readings, coaching, energy work, ingredients, resources, about, contact, and terms",
        "A multi-column footer and a full top navigation with a dropdown, built in CSS with no JavaScript",
        "Verified at 375px with no horizontal overflow, on top of a mobile menu that scrolls when the link list runs long",
        "A full migration off Wix: domain, DNS, and hosting moved, with the repository transferred to the client's GitHub account",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "The pitch for a template builder is that it is cheaper. The cost it hides is that the practice never owns the thing customers judge it by, and the most distinctive idea it has is usually the exact idea the template forbids.",
        "This build is the counter-argument. The animation that makes the homepage worth remembering is under three hundred lines of plain JavaScript over a canvas element. There is no framework to upgrade, no plugin to renew, no platform to ask permission from. When the work was done, everything got handed over: the domain, the repository, and the code. That is the difference between a site you rent and a site you own.",
      ],
    },
  ],
};

export const coldEmailPersonalizerCaseStudy: CaseStudy = {
  slug: "cold-email-personalizer",
  title: "Cold Email Personalizer",
  subtitle:
    "A lead-to-draft outbound system tested against a real, verified 270-lead list, where every draft traced back to something actually on the lead's own website.",
  isConcept: true,
  conceptNote:
    "A self-directed build, not a client engagement. The lead sourcing and draft figures below come from an actual run against a real, verified list rather than modeled math, but the system has not been deployed for a named client. The pipeline deliberately stops at Airtable instead of connecting a sender.",
  meta: [
    { label: "Sector", value: "Concept: Any outbound sales operation" },
    { label: "Lead List", value: "500 sourced, 270 verified (real data)" },
    { label: "Built", value: "2026" },
    { label: "Core Feature", value: "Scrape-grounded writing with a fact ban" },
    { label: "Review", value: "Airtable gate before anything sends" },
    { label: "Status", value: "Tested on a real list, not client-deployed" },
  ],
  stats: [
    {
      value: "500 → 270",
      label: "raw leads cleaned to unique, verified-email leads",
    },
    {
      value: "Zero",
      label: "invented details across the tested batch",
    },
    {
      value: "8",
      label: "target industries filtered before a single draft",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "This build turns a raw lead list into a folder of cold email drafts that each reference something real about the business they are going to. Every lead's company domain gets scraped for actual page copy before the writing model sees the row, which narrows the model's job to connecting what is genuinely there instead of guessing what a company like this probably does.",
        "It was tested end to end against a real, verified list: 500 raw leads sourced across eight target industries, cleaned and deduplicated down to 270 unique leads with verified emails. Every draft in the tested batch traced back to something actually on the lead's website. The pipeline stops at Airtable on purpose. Nothing sends without a human reading it first.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Cold email personalization tends to fail in one of two directions. The cheap version is mail-merge: swap in a name and a company, keep the same six sentences for everyone, and hope volume covers for the fact that it reads like a template. The expensive version throws a model at the problem and asks it to personalize, which sounds better right up until it invents a product line the company does not have or a recent expansion that never happened.",
      ],
      bullets: [
        "A prospect who gets an email that is wrong about their own business trusts the sender less than one who got a generic template",
        "Researching each lead's site by hand for one honest hook works, but it does not scale past a handful of sends a day",
        "The model needs real, defensible context at list volume, without quietly filling gaps with plausible-sounding fiction",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Scrape before writing, not instead of it. Every lead's company domain gets scraped for real homepage or about-page copy before the writing model ever sees the row. The model summarizes and connects what is actually on the page. It is not asked to know anything it was not handed.",
        "A hallucination bug traced to its root, not patched over. An earlier version had a quiet failure: when a scrape failed, the error message itself got passed downstream as if it were page content, and the writing model dutifully personalized against garbage. The fix was not a better prompt. It was making the scrape step fail loudly and skip the row cleanly, so the model only ever sees real content or nothing at all.",
        "Airtable as the review gate, not the send button. Every generated draft, subject and body both, lands in Airtable next to the lead's info, and nothing connects to a sending tool at this stage. That seam is deliberate. Getting to a batch of drafts worth reading is one problem. Deciding to send is a different one, and it belongs to a person.",
        "Dedupe before the list loads, not after drafts exist. Leads are deduplicated by email before they enter the sheet the workflow reads from. That is what turned 500 raw scraped leads into a clean list of 270, rather than 500 rows with a chunk of quiet duplicates burning API calls twice.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Lead sourcing: Apify (microworlds/leads-finder), an Apollo alternative that needs no Apollo login",
        "Filtering: job title, company size (1 to 10 and 11 to 20 employees), US-based, eight target industries, verified-email status only",
        "Automation: n8n, a single batch-loop workflow",
        "Context gathering: a per-lead website scrape of homepage and about-page copy",
        "Writing: GPT-4.1-mini, one generation per lead, with a voice-fenced and fact-fenced system prompt",
        "Review: an Airtable draft table with human approval before any send tool is connected",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      paragraphs: [
        "These come from an actual run against a real, verified lead list rather than modeled math. They are still concept-build results, not a client engagement outcome.",
      ],
      bullets: [
        "500 raw leads sourced across eight target industries, cleaned and deduplicated to 270 unique, verified-email leads",
        "The scrape-error bug caught and fixed at the source, so a failed scrape now skips the row instead of feeding the model its own error message",
        "Every draft in the tested batch grounded in real scraped site copy, with the never-invent-facts rule holding across the run",
        "The pipeline stops at Airtable. Scaling to the full list and connecting a sender are the two remaining, deliberately separate steps",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "The interesting work here was not the writing step. It was the bug. A scrape that failed silently and handed its own error message to the model looks fine in testing: you get a draft, it reads like an email, nothing throws. It is only wrong. Fixing that at the root instead of writing a cleverer prompt is the difference between a batch you skim and approve and a batch you have to fact-check line by line.",
        "The ban on inventing facts is what makes the review step cheap. Because the model can only write from what was actually scraped, a human reading the batch is checking tone, not accuracy. That is also why the build stops at Airtable rather than wiring in a sender. Getting to drafts worth reading is one problem, and deciding to send is a different one.",
      ],
    },
  ],
};

export const proposalAutopilotCaseStudy: CaseStudy = {
  slug: "proposal-autopilot",
  title: "Proposal Autopilot",
  subtitle:
    "A discovery-call-to-PDF proposal system built in n8n. It reads the call transcript, drafts the proposal from what was actually said, and sends the finished PDF, with nobody replaying the recording.",
  isConcept: true,
  conceptNote:
    "Adapted from an internal course project and rebuilt with real bug fixes and a different architecture. The test result is a confirmed fact from the build log: 14 of 14 nodes succeeded on a manual run and the finished PDF landed in the test inbox. The time-saved and monthly-volume figures are illustrative estimates, not numbers confirmed by a client.",
  meta: [
    { label: "Sector", value: "Concept: Any operation running discovery calls" },
    { label: "Built", value: "2026" },
    { label: "Test Run", value: "14 of 14 nodes passed (execution 2017)" },
    { label: "Core Feature", value: "One AI call, fenced to the transcript" },
    { label: "Tooling Cost", value: "$0 in paid design tooling" },
    { label: "Status", value: "Tested end to end, not client-deployed" },
  ],
  stats: [
    {
      value: "14/14",
      label: "nodes passed on an end-to-end run",
    },
    {
      value: "1",
      label: "AI call instead of two, removing a failure mode at no cost",
    },
    {
      value: "~6–8 hrs/mo",
      label: "redirected from drafting and formatting (modeled)",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "The moment a client record is marked ready in Airtable, this system finds the matching call in Fireflies, pulls the full transcript, and hands it to Claude. Claude drafts four sections from the conversation itself. A code node assembles those sections into a branded HTML proposal using the client's name, business, and logo already sitting in Airtable, converts it to a PDF, and emails it.",
        "Nobody opens a template. Nobody replays a recording to remember what was quoted. It was tested end to end on a manual run against a test client record: all 14 nodes succeeded, the transcript matched correctly, and the finished PDF, logo and pricing included, landed in the inbox.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "After a discovery call, someone has to turn a conversation into a document: replay the call, draft what was discussed, make it look professional, and get it into the client's inbox before the moment cools off. None of that work is hard. All of it is manual, all of it repeats for every prospect, and all of it competes with the time that should go to the next call.",
      ],
      bullets: [
        "The failure mode is usually not a bad proposal. It is a slow one, or an inconsistent one",
        "The person writing it is working from memory of a conversation that happened hours or days earlier",
        "Every proposal is the same four questions answered from scratch, by hand, exactly when attention is worth the most elsewhere",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "One AI call, constrained to the words already spoken. Claude reads the full transcript and drafts four sections: What We Discussed, Key Takeaways, What Happens Next, and Pricing. The system prompt instructs it to work only from the transcript, so the proposal cannot quote a number or a commitment that never came up on the call.",
        "Deterministic HTML, not a second AI call. The original version used a second model call to turn the drafted JSON into HTML, and that is where most of the debugging time went: broken image tags, escaped characters, output that would not start with an html tag no matter how the prompt was worded. Replacing that step with a code node that assembles the HTML directly from Airtable fields plus the drafted sections removed an entire category of failure at zero extra cost.",
        "Transcript matching by content, not position. The original build filtered on the first transcript in the account. That works by coincidence when there is exactly one call on file and breaks silently the moment there is a second. It was replaced with a code node that searches the full transcript list for a title containing the client's email and throws a loud error if nothing matches. A wrong proposal is worse than a failed run, and a failed run is at least visible.",
        "Real bugs, caught in testing rather than production. Airtable's API returns record data nested under .fields rather than flat on the record, so every expression reading Airtable data had to be corrected after a full failed run surfaced it. A later, unrelated node edit silently dropped the Gmail node's operation parameter. And PDF.co's authentication needs the API key in a header literally named x-api-key, not a Bearer-prefixed token, which looks like a broken integration until you know it.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Trigger: manual for testing, an Airtable status-change automation in production",
        "Client data: an Airtable Clients table holding email, name, business, and logo",
        "Call transcript: the Fireflies GraphQL API, matched by client email in the transcript title",
        "Drafting: Claude in an AI Agent node with a Structured Output Parser, returning four labeled sections as JSON",
        "Document build: a code node assembling branded HTML from Airtable fields plus the drafted sections",
        "PDF conversion: PDF.co, HTML to PDF on the free tier, with no paid design tooling required",
        "Delivery: Gmail OAuth2, sending the PDF to the client's email on file",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      paragraphs: [
        "The test result is a confirmed fact from the build log. The time and volume figures are illustrative estimates, not client-confirmed numbers.",
      ],
      bullets: [
        "14 of 14 nodes succeeded on a manual end-to-end run against a test client record, with the transcript matched correctly and the finished PDF landing in the test inbox",
        "One AI call instead of two, removing the HTML-generation failure mode entirely at no added cost",
        "Zero paid design tooling, running on PDF.co's free tier rather than a paid subscription",
        "Roughly 45 to 60 minutes of drafting, formatting, and sending removed per proposal, modeled at about 8 discovery calls a month",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "The interesting decision here was taking work away from the AI. A second model call to write the HTML sounds like the modern answer, and it is the part that broke constantly: tags that would not close, characters that escaped themselves, output that refused to start where it was told. Handing that job to a code node made the proposal render correctly every time, for free. Claude writes the words. The system builds the document.",
        "The transcript matching is the same lesson in a different place. Grabbing the first transcript in the account passes every test you run with one call on file, then quietly sends the wrong client the wrong proposal the day there are two. Matching on the client's email and throwing a loud error when nothing matches means the system fails visibly instead of confidently. That is the trade worth making every time.",
      ],
    },
  ],
};

export const knowledgeAssistantCaseStudy: CaseStudy = {
  slug: "document-knowledge-assistant",
  title: "Document Knowledge Assistant",
  subtitle:
    "A concept build: turning a company's own contracts, manuals, and transcripts into an assistant that answers in seconds, grounded in the source material and honest when the answer is not there.",
  isConcept: true,
  conceptNote:
    "Built as a self-initiated demonstration of the pattern for document-heavy businesses. It is not attached to a paying client, and the figures below describe the capability of the architecture rather than confirmed results from a specific engagement.",
  meta: [
    { label: "Sector", value: "Concept: Any document-heavy business" },
    { label: "Knowledge Source", value: "Unstructured docs (PDFs, transcripts, manuals)" },
    { label: "Built", value: "2026" },
    { label: "Core Feature", value: "Retrieval with a reranking pass" },
    { label: "Interface", value: "One webhook endpoint, any front end" },
    { label: "Status", value: "Working demo, not client-deployed" },
  ],
  stats: [
    {
      value: "Seconds",
      label: "to a sourced answer instead of manual searching",
    },
    {
      value: "1 drop",
      label: "a new file updates the whole knowledge base",
    },
    {
      value: "2-stage",
      label: "retrieval: wide recall, then reranked for precision",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Most businesses of any age are sitting on a pile of documents that hold the answers people need: contracts, manuals, policies, past proposals, training material, transcripts. The knowledge is there. Finding it means someone opening files and reading until they land on the right paragraph.",
        "This concept build turns that document pile into an assistant. Ask a plain-language question and it returns an answer drawn only from the company's own material, in seconds. Add a new file to a watched folder and it folds into the knowledge base automatically, with no retraining and no manual upkeep.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The cost of buried knowledge is quiet but real. It is the new hire who cannot find the standard clause and asks a partner. It is the same question answered five different ways because nobody can point to the source. It is a shelf of policy PDFs that only gets read when someone is already in trouble.",
      ],
      bullets: [
        "Answers live inside long documents nobody has time to read end to end",
        "The same questions get asked and re-answered because the source is hard to locate",
        "Generic AI tools make confident guesses instead of citing the company's actual material",
        "The knowledge walks out the door when the person holding it leaves",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Retrieval instead of a bigger prompt. Documents are broken into overlapping chunks, turned into mathematical representations, and stored in a vector database. When a question comes in, the system pulls only the handful of passages actually relevant to it rather than trying to stuff an entire library into the model. That is what keeps answers fast and grounded no matter how large the document set grows.",
        "A reranking step for precision, not just recall. A first pass gathers a wide net of possibly relevant passages. A second model then re-scores that set and keeps only the few that best answer the specific question. This two-stage retrieval is the difference between an assistant that is roughly on topic and one that is actually correct.",
        "Grounded answers, with the honesty to say it is not there. The assistant is instructed to answer only from the passages it retrieved, and to say plainly when the answer is not in the material. That single design choice is what makes it safe to put in front of staff or clients. It does not invent. It reports.",
        "The assistant is a service, separate from its face. The knowledge engine sits behind a single endpoint that any front end can call: a web app, a chat widget, an internal tool. The interface can change without touching the pipeline, and the pipeline can serve several interfaces at once.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Ingestion trigger: a watched cloud folder, where new files enter the pipeline automatically",
        "Chunking and embedding: documents split into overlapping chunks and embedded into vectors",
        "Vector store: Supabase with pgvector and a similarity match function",
        "Retrieval and rerank: a wide set of matches pulled, then re-scored by a reranker for relevance",
        "Generation: a language model answering strictly from the reranked passages",
        "Memory: per-user conversation history so follow-up questions keep context",
        "Interface: a single webhook endpoint any front end can call",
      ],
    },
    {
      id: "delivers",
      step: "05",
      title: "What It Delivers",
      paragraphs: [
        "As a concept build, these describe the capability of the pattern rather than confirmed results from a specific engagement.",
      ],
      bullets: [
        "Seconds from a plain-language question to a sourced answer, instead of minutes of opening and scanning files",
        "One drop: a file added to the watched folder is chunked, embedded, and searchable with no manual upkeep",
        "Answers drawn only from the company's own documents, with the assistant saying when something is not covered",
        "The same knowledge engine powering a public widget, an internal tool, and a client portal from one endpoint",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "The instinct with a document problem is to buy more software or reorganize the folders again. Usually the fix is different: take the material you already have and make it answerable. Retrieval with a reranking step, grounded generation, and a clean interface is enough to turn a static archive into something a person can simply ask.",
        "This pattern is not right for every case. A short, fixed set of facts belongs in a simple assistant, and structured records belong in a database. It earns its place when the knowledge is large, unstructured, and buried in prose. When someone says the answer is in there somewhere but nobody can find it, this is the build that fixes it.",
      ],
    },
  ],
};

export const letsAskSpiritCaseStudy: CaseStudy = {
  slug: "lets-ask-spirit",
  title: "Let's Ask Spirit",
  subtitle:
    "A medium's Wix site rebuilt by hand for people who arrive after a death: audited to WCAG 2.1 AA, cut from 11.2 MB to 4.8 MB, and shipped with a strict content security policy and not one tracking cookie.",
  meta: [
    { label: "Client", value: "Michael Edsel, Let's Ask Spirit" },
    { label: "Sector", value: "Spiritual Practice / Solo Practitioner" },
    { label: "Team Size", value: "1" },
    { label: "Location", value: "Rural Virginia" },
    {
      label: "Core Features",
      value: "Scroll-Driven Doorway, WCAG 2.1 AA, Four-Part Legal Suite",
    },
    { label: "Status", value: "Live at letsaskspirit.com" },
  ],
  stats: [
    {
      value: "57%",
      label: "lighter homepage after the scroll sequence was rebuilt",
    },
    {
      value: "9",
      label: "accessibility barriers found and fixed before launch",
    },
    {
      value: "0",
      label: "trackers, analytics scripts, or advertising cookies",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Michael Edsel is an evidential psychic medium working out of a mini farm in rural Virginia. Most people who find his website have recently lost someone. That single fact set every decision in the rebuild.",
        "The result is a seven-page hand-coded site. The homepage opens on a wooden doorway that swings wide as you scroll, drawn frame by frame on a canvas element with no framework and no third-party JavaScript. Behind that sits the work nobody photographs: a full WCAG 2.1 AA audit with every Level A and AA barrier closed, a homepage payload cut by more than half, a content security policy strict enough to run without unsafe-inline, and a site that sets no tracking cookies and loads no analytics at all.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The previous site was a Wix template. It worked, in the sense that it existed. What it could not do was carry the weight of what people come to this practice for, or answer the question every prospective client has and almost none of them ask out loud: what does evidential actually mean, and how is this different from a guess?",
        "There was a second, quieter problem. A practice like this attracts scepticism, and it serves people at their most vulnerable. A site that feels careless, or that quietly ships someone's grief to an analytics dashboard, undermines the work before a word is read.",
      ],
      bullets: [
        "A rented template on a platform that decided what the homepage could do",
        "No answer anywhere to the one question that separates this practice from a cold reading",
        "No policy pages, on a service where refunds, boundaries, and scope genuinely matter",
        "Nothing in place for visitors using a screen reader, a keyboard, or reduced motion",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "The visible half was a doorway. It is the practice's own metaphor, so the homepage makes you open it: a photographic sequence painted onto a canvas and scrubbed against scroll position, with the client's copy revealed underneath.",
        "The invisible half mattered more. Every finding was measured rather than assumed, and several assumptions turned out to be wrong. Converting the animation frames to WebP at their original size made the files larger, not smaller, because the source JPEGs were already well compressed. Frame count and resolution were the real levers. That is the whole method here: change one thing, measure it, keep it only if the number moves.",
      ],
      bullets: [
        "Client-supplied legal copy shaped into four pages: terms, refunds, disclaimer, privacy",
        "A privacy policy written from what the code actually does, not from a generator's assumptions",
        "Colour tokens split so the brand gold passes contrast on both light and dark backgrounds",
        "Reduced motion honoured throughout, including the doorway, which renders already open",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      paragraphs: [
        "Seven static pages of HTML, one stylesheet, one JavaScript file. No build step, no framework, no package manager, no database. Bookings run through Calendly and both forms post to FormSubmit, so there is no server to maintain and no stored personal data to leak.",
        "Hosting moved from a Wix template to Netlify, deploying from a private repository on every push. The domain stayed registered at Wix, where the DNS records were repointed by hand, since Wix does not allow nameserver changes from its own DNS screen. Response headers, clean URLs, and cache lifetimes are all declared in configuration rather than bolted on.",
      ],
      bullets: [
        "Content security policy allowlisting only the origins the site genuinely uses",
        "No unsafe-inline, which meant moving the last inline style attributes into the stylesheet first",
        "HSTS, nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy set at the host",
        "Sitemap, robots, canonical tags, Open Graph, and LocalBusiness schema with real prices",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      paragraphs: [
        "The homepage went from 11.2 MB to 4.8 MB. The doorway sequence, which was 97 JPEGs requested all at once, is now 49 WebP frames that stream in after the first one has already painted, so the hero is visible before the animation finishes downloading.",
        "A full WCAG 2.1 AA audit turned up ten findings and no critical barriers. Nine were fixed before launch: a carousel that advanced itself with no way to stop it, no skip link, no main landmark, a homepage with no h1, heading levels that skipped, an unlabelled decorative canvas, and a focus ring that was invisible against the dark sections. The tenth was a verification note, not a defect.",
      ],
      bullets: [
        "Every image carries alt text and every form control is properly labelled",
        "Contrast passes AA sitewide, including the gold, which is used only on dark backgrounds",
        "The certificate, the redirects, and all seven pages verified on the live domain, not locally",
        "A launch social kit and a captions document handed over with the site",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "Accessibility, performance, and privacy get treated as enterprise concerns, the sort of thing you get to once you are big enough. That is backwards. A solo practitioner has less margin for a visitor who cannot use the site, not more, and the people arriving here are often distracted, upset, and on a phone with poor signal.",
        "None of this work is visible in a screenshot. A visitor will never know the carousel can be paused, that the doorway holds still if their system asks for reduced motion, or that nothing followed them off the page. They will only notice that the site loaded quickly and felt calm. That is the point.",
      ],
    },
  ],
};

export const supplySaWebsiteCaseStudy: CaseStudy = {
  slug: "supply-sa-website",
  title: "Supply SA Website",
  subtitle:
    "How a San Antonio procurement nonprofit's eleven-page WordPress site was rebuilt and swapped live with every old link intact, a 102 MB autoplay video gone, and zero contrast failures on the new pages.",
  meta: [
    { label: "Client", value: "Supply SA" },
    { label: "Sector", value: "Nonprofit / Economic Development" },
    { label: "Location", value: "San Antonio, TX" },
    { label: "Platform", value: "WordPress + Elementor" },
    {
      label: "Core Features",
      value: "Audience-Split Homepage, Self-Updating Listings, WCAG AA Contrast",
    },
    { label: "Status", value: "Live at supply-sa.org" },
  ],
  stats: [
    {
      value: "102 MB",
      label: "of autoplay video removed from behind nearly every page",
    },
    {
      value: "0",
      label: "contrast failures on the rebuilt pages",
    },
    {
      value: "11",
      label: "pages swapped live with every old link intact",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Supply SA is a San Antonio nonprofit that helps small, local, and veteran-owned businesses get certified and compete for public contracts. It serves two audiences that come looking for opposite things: businesses trying to sell to government, and the agencies and companies trying to find them.",
        "The site ran on WordPress and Elementor, and it had drifted page by page. All eleven pages were rebuilt on the same install, approved as design mockups first, and swapped into the live pages on one day in September 2026 without breaking a menu link or a bookmarked address.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Nothing on the old site was broken in a way anyone would report. It was broken in the ways that quietly cost visitors: slow to load, hard to read, and easy to get lost in.",
      ],
      bullets: [
        "A 102 MB, 4K video autoplayed behind the hero on nearly every page, so every visit started with a download most phones should never make",
        "Brand teal used as text at contrast ratios as low as 2.59:1, and one download button measured 1:1, its text the same color as its background",
        "The team page carried 26 H1s, one for every staff and board name, and not one headshot had alt text",
        "Contact buttons on two pages pointed at a /contact/ page that returned a 404",
        "Blog dates in day-month order on a Texas site, posts in no order, and twelve links that all read Read More",
        "The contact form pre-selected its demographic answers, so its required fields never fired and untouched submissions recorded answers nobody gave",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Design first, in Supply SA's own colors. Every page got two design directions side by side on a shared canvas. One was picked and edited directly before anything was built, so the build was never the place where decisions got made.",
        "Build from code, not from clicking. Each approved page was generated as Elementor layout data by a script. A fix meant changing the generator once and rebuilding, rather than hunting through forty panels. The same scripts checked every text and background pair against WCAG AA and held a type floor: no label under 13px, no body copy under 16px.",
        "Let WordPress hold the content. The site already had custom post types for staff, board members, meetings, blog posts, partner portals, and events. The old pages ignored most of them and repeated the same content by hand. The new pages loop over them, so publishing a blog post or adding a board member updates the page on its own.",
        "Change the pages without changing the addresses. Each live page was duplicated as a dated backup draft, then the new layout was copied into the existing page, so menus, the front-page setting, and every inbound link kept pointing at the same place. Two pages moved to cleaner addresses, each with a permanent redirect from the old one.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "WordPress with Elementor and PRO Elements, the stack the site already ran: no new theme, no new page builder",
        "Python generators that produce each page's Elementor data, with the contrast audit and type floor built in",
        "Loop Grids over the existing custom post types and ACF fields: team, board members, board meetings, blogs, partner portals, and events",
        "A small WPCode snippet that sorts events into upcoming and recently held by their real dates, which Elementor cannot do on its own",
        "Header and footer rebuilt as new ElementsKit templates, with the old ones set to draft rather than deleted",
        "The contact form cloned from the live one with every label and field ID untouched, because Supply SA's intake app maps submissions by those labels",
        "Supply SA's own teal, charcoal, and gray-blue, with a darker teal (#0F7A79) wherever teal has to carry text",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "What Shipped",
      bullets: [
        "All eleven pages live on September 10, 2026, each checked logged out against its new heading and title",
        "The 102 MB hero video gone from every page, replaced by still images and solid bands",
        "Zero contrast failures across the rebuilt pages, checked pair by pair rather than by eye",
        "Blog dates in US order, newest first, with every post title as its own link",
        "Every old address still resolves: the two moved pages carry permanent redirects, and everything else kept its URL",
        "Every original page kept as a dated draft, so any page can be put back",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "An economic development organization is judged on whether small businesses can actually reach it. A site that makes a business owner on a phone download a 102 MB video, squint at pale teal text, and hit a 404 on the contact button is telling them the process will be hard before it starts.",
        "Most of this work is invisible on purpose. Nobody will notice that the contact form still feeds the intake system, that a moved page redirects, or that a new blog post appears without anyone touching the layout. They will notice that the site loaded, made sense, and sent them where they meant to go.",
      ],
    },
  ],
};

export const masterColorCaseStudy: CaseStudy = {
  slug: "master-color-salon",
  title: "Master Color Beauty Salon",
  subtitle:
    "How a color-correction salon got a bilingual site built around the one question its owner answers all day, shipped at 102 KB with no frameworks, no analytics, and no tracking of any kind.",
  meta: [
    { label: "Client", value: "Master Color Beauty Salon" },
    { label: "Sector", value: "Beauty / Local Service" },
    { label: "Team Size", value: "1" },
    { label: "Location", value: "San Antonio, TX" },
    {
      label: "Core Features",
      value: "Bilingual EN/ES, Lift-Scale Explainer, Booksy Booking",
    },
    { label: "Status", value: "Live at mastercolorbeautysalon.co" },
  ],
  stats: [
    {
      value: "102 KB",
      label: "total page weight across 14 requests",
    },
    {
      value: "0",
      label: "frameworks, analytics or tracking scripts shipped",
    },
    {
      value: "2",
      label: "languages, every string switching without a page reload",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "Master Color Beauty Salon sits inside Rolling Oaks Mall in San Antonio. It is owned by Cecy, a master colorist with 25 years behind the chair, and it is a color salon rather than a salon that also does color. The money is in correction work: undoing what someone else did, at $250 and about four hours.",
        "The site is three pages, written by hand, in English and Spanish. The centerpiece is not a gallery or a services grid. It is a diagram of the hair lift scale, built to answer the question that decides whether someone books at $250 or walks.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "A color correction costs more than four haircuts and takes most of a working day. Search traffic for it is full of people who have already had a bad experience and are now suspicious of the next quote. A price with nothing behind it reads as a markup.",
        "The salon also serves a heavily bilingual city, and a Spanish speaker landing on an English page does not stay to hunt for a toggle.",
      ],
      bullets: [
        "The highest-intent search in the niche is a question about brass, not a request for a booking",
        "A $250 price stated cold, with no explanation, loses to a cheaper quote that is worse work",
        "Half the market reads Spanish first, and a translated page that reloads is a page people leave",
        "Booking lives on Booksy, so the site had to hand visitors off cleanly rather than rebuild scheduling",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Lead with the explanation, not the price. Lifting hair exposes the pigment underneath it, which runs red to orange to gold to yellow as it lightens. Brass is that pigment showing through. The site lays out levels one through ten as real swatches with the underlying-pigment band beneath them, and puts the section immediately before pricing. By the time a visitor reaches $250, they already know what the four hours buy. The section answers the highest-intent question found in research, and it doubles as the argument for the price.",
        "Two languages, no reload, no second site. Every translatable string carries its English and Spanish inline, and the toggle swaps them in place and updates the document language for screen readers and search engines. There is no duplicate page tree to maintain and no third-party translation widget in the critical path.",
        "Send booking where booking already works. The salon runs on Booksy and had no reason to leave it. The catch was that the vanity booking subdomain redirects through a link-attribution service and lands mobile visitors on an app-install prompt instead of a booking screen. Every booking link on the site uses the canonical Booksy URL instead, which is the difference between a visitor booking and a visitor being asked to download something.",
        "Verify the security policy against a control, not against silence. The site ships a content security policy with no unsafe-inline, which was straightforward because there is no inline style or script anywhere in the markup. A policy that looks clean because nothing reported a violation is not the same as a policy that works. A deliberately blocked script was injected first to confirm the violation listener actually fired, and only then was the clean result on the real pages treated as meaningful.",
      ],
    },
    {
      id: "architecture",
      step: "04",
      title: "Architecture",
      bullets: [
        "Three hand-written pages: home, booth rental, privacy. No build step, no framework, no package manager",
        "Bilingual layer: paired data attributes on every translatable node, swapped in place by vanilla JavaScript, with the document language attribute updated on toggle",
        "Lift scale: CSS-rendered swatches for levels one through ten plus the underlying-pigment band, no images",
        "Booking: canonical Booksy links throughout, deliberately avoiding the vanity subdomain and its redirect chain",
        "Structured data: HairSalon schema with real hours, real prices and a real address; BreadcrumbList on the non-home pages",
        "Machine readability: llms.txt at the root covering hours, services, prices and the brass explanation, for AI assistants answering local queries",
        "Security: content security policy with no unsafe-inline, plus HSTS, nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy, declared at the host",
        "Hosting: static deploy on Cloudflare Pages, clean URLs, no server and nothing to patch",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "What Shipped",
      bullets: [
        "102 KB total page weight across 14 requests, with largest contentful paint at 236 ms and zero cumulative layout shift",
        "Zero frameworks, zero analytics, zero tracking cookies; the privacy policy says so in writing and the site matches it",
        "Full English and Spanish parity across 156 translatable strings, switching without a page reload",
        "Content security policy verified against a deliberate negative control rather than assumed from a quiet console",
        "Source photography kept outside the deploy directory, so 68 MB of the client's original files are not sitting on a public URL",
        "Handed off as plain HTML, CSS and JavaScript, with no dependency tree for the next person to maintain",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "Local service sites usually sell by asserting quality. Twenty-five years of experience, healthy hair, satisfaction guaranteed. Every competitor says the same thing, so none of it moves anyone. Teaching the customer one concrete thing they came to find out does move them, and it happens to be the same thing that makes the price make sense.",
        "The rest of the work does not show up in a screenshot. Nobody will notice that the booking link skips a redirect that would have asked them to install an app, or that the Spanish toggle does not reload the page, or that nothing on the site is watching them. They will notice that it loaded instantly, answered their question, and let them book.",
      ],
    },
  ],
};

export const phillyPeaceCaseStudy: CaseStudy = {
  slug: "philly-peace-in-progress",
  title: "Philly Peace in Progress",
  subtitle:
    "How a West Philadelphia youth nonprofit got 40 posts written, designed, and scheduled to carry its social channel through the holidays, plus a calendar system its team can keep running on its own.",
  meta: [
    { label: "Client", value: "Philly Peace in Progress" },
    { label: "Sector", value: "Youth Violence Prevention" },
    { label: "Location", value: "Philadelphia, PA" },
    { label: "Engagement", value: "Pro Bono via Catchafire" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Delivered and Handed Off" },
  ],
  stats: [
    {
      value: "40 posts",
      label: "Written, designed, and scheduled",
    },
    {
      value: "10 hrs",
      label: "Volunteered start to finish",
    },
    {
      value: "$1,792",
      label: "Estimated value to the org (Catchafire estimate)",
    },
  ],
  testimonial: {
    text: "I want to highlight the incredible work Ayanna brought to Philly Peace in Progress! At a moment when we needed strong support, she stepped in and produced several beautifully crafted social media posts with impressive speed and creativity. Her execution was exceptional — she truly went above and beyond and surprised me with how quickly and professionally she delivered. Volunteers like her make a powerful impact.",
    attribution: "Crystal N., Executive Director, Philly Peace in Progress",
  },
  gallery: [
    {
      src: "/projects/philly-peace-in-progress/trusted-adult-list.png",
      alt: "Philly Peace in Progress post titled Make a Trusted Adult List, asking youth to name three people who listen, help at school or home, and can be called if they feel unsafe",
      caption: "Safety network",
    },
    {
      src: "/projects/philly-peace-in-progress/handle-a-rumor.png",
      alt: "Philly Peace in Progress post titled How to Handle a Rumor, with three steps: don't repost it, check facts, talk to a trusted adult",
      caption: "Conflict prevention",
    },
    {
      src: "/projects/philly-peace-in-progress/take-a-break.png",
      alt: "Philly Peace in Progress post titled It's Okay to Take a Break from Social Media, with tips on notifications, time limits, and going offline",
      caption: "Mental health",
    },
    {
      src: "/projects/philly-peace-in-progress/help-at-school.png",
      alt: "Philly Peace in Progress resource card titled Need Help at School, giving students exact phrases to ask a teacher for help",
      caption: "School support",
    },
    {
      src: "/projects/philly-peace-in-progress/first-job-interview.png",
      alt: "Philly Peace in Progress post titled Your First Job Interview, with tips to start with your interest, use a real example, and ask a question",
      caption: "Job readiness",
    },
    {
      src: "/projects/philly-peace-in-progress/homework-help.png",
      alt: "Philly Peace in Progress post promoting free homework help through the Free Library of Philadelphia LEAP program",
      caption: "Local resources",
    },
  ],
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "Philly Peace in Progress works with young people in West Philadelphia, ages 10 to 25, who have been impacted by trauma. They teach youth how to deal with the obstacles they run into, resolve conflict in healthier ways, and build resilience, through mentoring, educational and cultural enrichment, and life skills work that reaches their families too.",
        "It is the kind of work that changes outcomes for kids, run by a small team that is already stretched.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Their social channel was already active. What they needed was content to keep it that way through the holidays, the stretch when a small team has the least time and the youth they serve can use the most support. The message was strong. The capacity was not. Nobody on staff had hours to plan, write, design, and schedule posts week after week, and a channel that goes quiet loses the engagement and awareness it took months to build.",
      ],
      bullets: [
        "A holiday stretch with no content in the pipeline",
        "No content plan tying posts back to their programs",
        "No templates, so every future post would start from a blank page",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "I treated this as an operations problem, not a design one. Posts are the output. The real deliverable is a process the team can repeat without a volunteer in the loop.",
      ],
      bullets: [
        "Content pillars pulled straight from their mission: safety networks, conflict prevention, mental health, school support, job readiness, and local resources",
        "ChatGPT used to brainstorm topics and draft captions, then edited by hand so the voice speaks to teens without talking down to them",
        "Canva templates built on their brand pink, navy, and logo so every post looks like it came from the same org",
        "Every post ends in a specific action (save this, write down three names, check your branch) because a post a teen saves keeps working after the scroll",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "All 40 posts went into a scheduler, so the account publishes on its own through the holidays while the team runs programs. Alongside it, a reusable content calendar built in Google Sheets maps pillars to days, tracks what has been posted, and leaves slots open for events and announcements.",
        "The goal was to make the next month cheaper than the first. With pillars defined, templates built, and a calendar to fill, a new post is an edit and a caption, not a design project.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "40 posts written, designed, and scheduled to run through the holidays",
        "Reusable content calendar template handed off for months of future planning",
        "Delivered in 10 volunteer hours, an estimated $1,792 the org kept for programs",
        "Executive Director called the work exceptional and the delivery fast and professional",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "Small nonprofits rarely lose reach because their message is weak. They lose it because nobody has the hours to say it consistently. A few templates, a defined set of topics, and a calendar turn social media from a recurring scramble into a routine a small team can actually keep.",
        "If youth violence prevention matters to you, follow and support Philly Peace in Progress at phillypeaceinprogress.org. If you have a skill a nonprofit could use, Catchafire is a straightforward way to give it.",
      ],
    },
  ],
};

export const hvaResourceCenterCaseStudy: CaseStudy = {
  slug: "hva-resource-center",
  title: "HVA State Representative Resource Center",
  subtitle:
    "How Handicapped Veterans Association got a private resource center for its three-state pilot, where five roles each see only their own documents and every file is checked before it opens.",
  meta: [
    { label: "Client", value: "Handicapped Veterans Association" },
    { label: "Sector", value: "Nonprofit / Veterans" },
    { label: "Pilot states", value: "Kentucky, North Carolina, Illinois" },
    { label: "Engagement", value: "Pro Bono via Taproot Foundation" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Live in Production" },
  ],
  stats: [
    {
      value: "202",
      label: "Automated access checks passing",
    },
    {
      value: "~3 hrs",
      label: "To build, from scratch",
    },
    {
      value: "$660",
      label: "Pro bono value (Taproot Foundation figure)",
    },
  ],
  gallery: [
    {
      src: "/projects/hva-resource-center/state-rep-kentucky.png",
      alt: "The HVA Resource Center signed in as a Kentucky State Representative, showing the Shared HVA Library and Kentucky tabs, state categories and Kentucky documents with Preview and Download buttons",
      caption: "State Representative view, sample documents",
    },
    {
      src: "/projects/hva-resource-center/account-manager-phone.png",
      alt: "The HVA Resource Center on a phone, signed in as an HVA Account Manager at Lexington VA Medical Center",
      caption: "HVA Account Manager on a phone",
    },
    {
      src: "/projects/hva-resource-center/sign-in.png",
      alt: "The HVA Resource Center sign-in page with the Veterans Crisis Line banner",
      caption: "Private sign-in",
    },
  ],
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "Handicapped Veterans Association is piloting a state program in Kentucky, North Carolina and Illinois. Each state has a State Representative and an HVA Account Manager at each VA regional hospital, and their crews table in their communities to teach people about VA suicide prevention training.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Everyone in the pilot needs the same playbook: governance documents, outreach checklists, brand materials, event locations and state reports. There was no system for it yet, and the lines between people mattered as much as the shared material.",
      ],
      bullets: [
        "People in one state must never see another state's working files",
        "Volunteers should only see the outreach material they need",
        "The national office has to stay in control of what is official",
        "HVA needed a record of who opened what, for regular access reviews",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "I built it as one WordPress plugin instead of a site on HVA's server. Their team preferred not to share server or DNS access, so I developed and tested it on a local copy, recorded a walkthrough, and handed over a single file their CTO installed. The constraint turned into a cleaner handoff: nothing to migrate and no test data on their server.",
        "Documents are stored outside the website folder and served through one route that checks the person's role, state and the document's status first. Anyone who isn't allowed gets a plain \"File not found,\" so a shared link does not even confirm the file exists.",
      ],
    },
    {
      id: "testing",
      step: "04",
      title: "Testing and Security",
      paragraphs: [
        "A test suite signs in as every role and tries to reach what it shouldn't: opening each document directly, editing the address bar to reach another state, searching for another state's files, and the usual WordPress side doors. It finished at 202 passing checks.",
        "A security review before delivery caught a WordPress default that deletes everything a user wrote when their account is deleted. Removing a departed staff member the wrong way would have erased their documents. That is now blocked, with a test that proves it.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "202 automated checks confirm each of the five roles sees only what it should",
        "Three pilot states, with new states added from an admin screen and no code changes",
        "Shipped as one plugin file with a setup of about 30 minutes, with no server access needed during the build",
        "Built from scratch in about 3 hours, valued by Taproot Foundation at $660",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "A pilot program depends on the people in the field having the right material at the right moment. The usual answer is a shared drive that fills with duplicates, where nobody can say which version is official or who has seen what. Role-based access and tests that prove it are what let a small team hand this to volunteers with confidence.",
      ],
    },
  ],
};

export const cmmcDocumentationCaseStudy: CaseStudy = {
  slug: "cmmc-level-2-documentation",
  title: "CMMC Level 2 Documentation System",
  subtitle:
    "How I rebuilt a defense contractor's CMMC Level 2 documentation: 110 control policies checked against the official sources, 24 scoring errors corrected, and the SSP, incident response plan, 13 SOPs, and 10 registers an assessment runs on.",
  meta: [
    { label: "Client", value: "Private defense contractor (confidential)" },
    { label: "Sector", value: "Defense Industrial Base" },
    { label: "Framework", value: "CMMC Level 2 / NIST SP 800-171 Rev. 2" },
    { label: "Delivered", value: "2026" },
    { label: "Core Features", value: "Policies, SSP, IRP, SOPs, Registers" },
    { label: "Status", value: "Complete, Handed Off" },
  ],
  stats: [
    {
      value: "110",
      label: "Control policies with all 320 assessment objectives",
    },
    {
      value: "24",
      label: "SPRS point values corrected",
    },
    {
      value: "13",
      label: "SOPs mapping every assessment objective",
    },
  ],
  phases: [
    {
      id: "summary",
      step: "01",
      title: "Executive Summary",
      paragraphs: [
        "A private defense contractor preparing for CMMC Level 2 had a set of policies and a self-assessment crosswalk that looked complete. Read against the official sources, they weren't. Most policies shared one generic statement per control family, about 30 of those statements didn't address the control they sat under, and 24 of the crosswalk's scoring values were wrong.",
        "I rebuilt all 110 control policies from the official requirement text and assessment objectives, corrected the scoring, and wrote the plans, procedures, and registers that were missing. Everything is cross-linked in the client's SharePoint, so each policy points to the SOP that carries it out and the register that proves it. The client got a consultant-grade documentation set without paying consultant rates.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Level 2 covers the 110 security requirements in NIST SP 800-171, broken into 320 assessment objectives an assessor checks one by one. Documentation that is close enough doesn't pass. The client's existing set had problems an assessor would find quickly.",
      ],
      bullets: [
        "Policy statements written once per control family instead of per control, with about 30 that didn't address their control at all",
        "At least one requirement still quoted from the older Rev. 1 wording",
        "24 SPRS point values in the self-assessment crosswalk that didn't match the official scoring table",
        "No System Security Plan, incident response plan, SOPs, or registers in the set to show the policies were being followed",
        "Consultant-built Level 2 documentation commonly runs $10,000 to $50,000",
      ],
    },
    {
      id: "constraint",
      step: "03",
      title: "The Constraint",
      paragraphs: [
        "This is documentation that gets audited word by word. A policy that sounds right but can't be traced to a specific requirement and objective is a finding. So nothing could be paraphrased from memory or from a template. Every requirement and objective had to come from the official source and be checked against a second one.",
        "The scoring errors carried a second risk. Under the CMMC rule, only lower-value requirements can be left open on a Plan of Action and Milestones. Two controls listed at 1 point were actually worth 5, which means gaps the client might have planned to defer on a POA&M could not be deferred at all.",
        "It also had to live where the team already worked. Everything stayed in the client's SharePoint, with no new compliance tool and no new vendor.",
      ],
    },
    {
      id: "approach",
      step: "04",
      title: "The Approach",
      paragraphs: [
        "Built with Claude, verified against the sources. I used Claude to do the drafting, cross-referencing, and register building, which is how one person turned around a package this size. Nothing it produced was taken on its word. Every requirement, objective, and point value was checked against the official documents before it went into the client's library.",
        "Official sources only, checked twice. Requirement text came from NIST SP 800-171 Rev. 2. The 320 assessment objectives came from the DoD CMMC Assessment Guide, Level 2 (v2.13). Both were checked against NIST SP 800-171A and matched word for word.",
        "Policies written per control. Each policy statement was rewritten from that control's own requirement text, replacing the generic family statements.",
        "Scoring fixed at the source. The crosswalk's point values were corrected against the CMMC scoring table in 32 CFR 170.24, which changes both the client's score and which gaps can go on a POA&M.",
        "Every policy linked to its proof. Each policy links to the SOP that carries it out and the registers that record it. Each SOP includes a table mapping every assessment objective to the section that covers it.",
        "Registers tested before handoff. Each spreadsheet was run with sample data before it was uploaded, so the client's team starts with tools that already work.",
      ],
    },
    {
      id: "delivered",
      step: "05",
      title: "What Was Delivered",
      bullets: [
        "110 control policies with official requirement text, all 320 assessment objectives, owners, sign-offs, review dates, and an evidence register",
        "A corrected self-assessment crosswalk with 24 SPRS values fixed",
        "A System Security Plan built on the NIST SP 800-171 SSP template",
        "An incident response plan covering DFARS 252.204-7012 reporting: the 72-hour DIBNet report, DC3 malware submission, and 90-day image preservation",
        "13 SOPs, each mapping every assessment objective to the section that covers it",
        "10 registers: POA&M tracker, asset and software inventory, incident tracker, account and access register, change log and baselines, audit log review record, training and personnel tracker, physical access and maintenance log, media and sanitization log, and risk register",
      ],
    },
    {
      id: "results",
      step: "06",
      title: "Results",
      bullets: [
        "All 110 policies now quote the current requirement text and all 320 assessment objectives, verified against three official sources",
        "About 30 policy statements that didn't address their control were rewritten",
        "24 scoring errors fixed before they could skew the SPRS score or a POA&M decision",
        "A documentation package consultants commonly price at $10,000 to $50,000, delivered without the consultant bill",
        "Complete and handed off, with the client's team owning the system",
      ],
    },
    {
      id: "why-it-matters",
      step: "07",
      title: "Why This Matters",
      paragraphs: [
        "Most small defense contractors don't struggle with CMMC because they lack security. They struggle because their paperwork looks done and isn't. Generic policies, outdated wording, and a wrong point value all look fine until an assessor reads them line by line.",
        "The fix is unglamorous: start from the official requirement text, check it against a second source, write one policy per control, and link every policy to the procedure and record that prove it. That's the difference between having documents and being able to defend them.",
      ],
    },
  ],
};

export const candidExpressionsCaseStudy: CaseStudy = {
  slug: "candid-expressions",
  title: "canDID Expressions",
  subtitle:
    "How a peer-led nonprofit for adults living with dissociation got a calm, predictable WordPress site its founder runs herself, with every form, payment, and old link carried over.",
  meta: [
    { label: "Client", value: "canDID Expressions" },
    { label: "Sector", value: "Nonprofit / Peer Support" },
    { label: "Platform", value: "WordPress + Divi 5" },
    { label: "Engagement", value: "Pro Bono via Catchafire" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Delivered and Handed Off" },
  ],
  stats: [
    {
      value: "60",
      label: "old addresses carried over, none broken",
    },
    {
      value: "16",
      label: "paid forms with payment settings rebuilt",
    },
    {
      value: "51",
      label: "pages passing an accessibility scan on desktop and phone",
    },
  ],
  testimonial: {
    text: "We worked with Ayanna to redesign our nonprofit's website, candidexpressions.org, and it was a wonderful experience! From our first conversation through launch, she answered emails and questions quickly, was responsive to requests for adjustment, and brought creativity and professionalism to each step. She was organized, detail-oriented, and communicated clearly, making the entire process smooth and pleasant. What really stands out is that she took the time to understand our mission and wove our philosophy into every aspect of the project. Our finished website reflects the calm, welcoming tone we envisioned. Ayanna had the perfect balance of collaborating with us, listening to our input, and independently moving the project forward. We're deeply grateful for her work and highly recommend Ayanna to anyone looking for a talented, thoughtful, and collaborative web designer!",
    attribution: "Corrine L., Founder and Director, canDID Expressions",
  },
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "canDID Expressions is a peer-led 501(c)(3) where adults living with dissociative identity disorder (DID) and other forms of trauma-based dissociation connect and create. Members meet online for writing and expressive arts workshops, open mics, and one-on-one peer mentoring and writing coaching, led by people with lived experience.",
        "It is a small, volunteer-powered team doing work very few organizations do: giving people who live with dissociation a community built by and for them.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The old site was mostly long paragraphs, with the same information repeated in different places and no clear path from \"I just found you\" to \"I signed up.\" For this audience that is more than a usability issue. The founder's brief was one sentence: for people with a history of trauma, predictability is safety.",
      ],
      bullets: [
        "Pages that read differently from one another, so visitors had to relearn the site each time",
        "27 forms, 16 of them taking payments, that all had to keep working through the move",
        "60 page addresses already shared in newsletters and posts",
        "A founder who needed to run the site herself after handoff, without a web team",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "I treated calm as a requirement, not a style. Every page follows the same pattern, so visitors always know where they are. The whole picture comes first, with depth for anyone who wants it. Nothing moves unless the visitor asks it to.",
      ],
      bullets: [
        "One consistent page structure across all 51 pages",
        "Her own words kept wherever possible, reorganized so each page answers one question",
        "Workshops, writing, prompts, and the team each managed from their own simple form",
        "Accessibility checked page by page on desktop and on a phone",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is a fresh WordPress build on Divi 5. A start screen with nine buttons covers the jobs the founder actually does, each with its own step-by-step guide. Workshops add themselves to the homepage and drop off the day after their last meeting, so the schedule never goes stale.",
        "A forms export quietly leaves payment settings behind, so registrations would have said thank you without charging a card. Those settings were rebuilt on all 16 paid forms before launch, and every old address redirects to its new home.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "All 60 old addresses still land on the right page, including links in past newsletters",
        "All 27 forms carried over, with payments rebuilt on the 16 that take money",
        "10 how-to guides in the dashboard so the founder runs the site on her own",
        "All 51 pages passed an accessibility scan on desktop and on a phone",
        "The founder called the finished site the calm, welcoming tone they envisioned",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "Small nonprofits don't have a web team. A site only helps them if it keeps working after the designer leaves, and if the people it serves feel safe using it. For canDID Expressions, that meant designing for predictability first and handing over a system the founder can keep running.",
        "If this work matters to you, learn more and support canDID Expressions at candidexpressions.org.",
      ],
    },
  ],
};

export const casaChocolatesCaseStudy: CaseStudy = {
  slug: "casa-chocolates",
  title: "Casa Chocolates",
  subtitle:
    "How a one-person bean-to-bar chocolate shop got a website that runs on the Square account it already uses, with stock and shipping updated from a phone.",
  meta: [
    { label: "Client", value: "Casa Chocolates" },
    { label: "Sector", value: "Food / Retail" },
    { label: "Platform", value: "Custom build on Cloudflare + Square" },
    { label: "Engagement", value: "Website and online store" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Live" },
  ],
  stats: [
    {
      value: "16",
      label: "bars priced and stocked live from Square",
    },
    {
      value: "20",
      label: "old store addresses redirected, none broken",
    },
    {
      value: "0",
      label: "accessibility issues on desktop and phone",
    },
  ],
  phases: [
    {
      id: "business",
      step: "01",
      title: "The Business",
      paragraphs: [
        "Casa Chocolates is a veteran-owned, bean-to-bar chocolate shop in San Antonio. Derik Swee started it in a home kitchen in 2014, and today he takes every bar from raw cacao to finished wrapper in his shop on West Bitters Road. Each bar uses cacao from one country, plus one Signature Blend of Vietnam and Ecuador.",
        "Fewer than 300 shops in the U.S. make chocolate from the bean. Casa is the only one in San Antonio.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Derik makes and sells everything himself. A new website could not add to his week.",
      ],
      bullets: [
        "Chocolate melts, so online shipping has to stop in the summer and start again in the fall",
        "He sells at the register all day, so online stock has to follow what happens in the shop",
        "Wholesale requests needed to reach his inbox, and newsletter sign-ups his Square customer list",
        "His domain also runs his Microsoft 365 email, which could not go down during the move",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "I built three design directions from his own photos and wrapper art, and Derik picked one. From there he sent changes by pinning comments right on the pages, and each comment became a ticket I worked through.",
      ],
      bullets: [
        "His own logo lettering, with ink drawings in the style of his wrappers",
        "A legend that separates tasting notes, which come from the bean, from real add-ins",
        "A tasting flight builder for people who don't know where to start",
        "Allergen notes on every nut bar",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is a hand-coded static build on Cloudflare, connected to Square. Prices and stock load live from his catalog. Checkout hands the basket to Square, which adds sales tax and takes payment, so every order lands in the dashboard he already uses.",
        "A private page on his phone, behind a PIN, lets him add a new batch or recount the shelf, and Square updates right away. The same page switches online shipping on or off and sets his flat rate. Wholesale requests go to his inbox, newsletter sign-ups go into Square, and his wholesale prices stay out of the public product feed.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "16 bars priced and stocked live from Square, with checkout tested end to end, sales tax included",
        "A phone page for stock and shipping, so he never logs in to a website dashboard",
        "0 accessibility issues across every page, on desktop and on a phone",
        "All 20 old store addresses redirect to the new site",
        "21 domain records moved to new hosting with his email running the whole time",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "A small maker's website should take work off his plate. Casa's runs on the tools Derik already uses and knows when a bar is gone, so he can keep making chocolate.",
      ],
    },
  ],
};

export const readingWithMrsRichardsonCaseStudy: CaseStudy = {
  slug: "reading-with-mrs-richardson",
  title: "Reading With Mrs. Richardson",
  subtitle:
    "How a Memphis literacy nonprofit got a custom-coded website that its founder still runs from the Wix dashboard she already knew.",
  meta: [
    { label: "Client", value: "Reading With Mrs. Richardson" },
    { label: "Sector", value: "Nonprofit / Literacy" },
    { label: "Platform", value: "Astro on Wix Headless" },
    { label: "Engagement", value: "Pro Bono via Taproot Foundation" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Delivered and Handed Off" },
  ],
  stats: [
    {
      value: "0",
      label: "accessibility violations on desktop and phone",
    },
    {
      value: "20",
      label: "blog posts carried over, old links forwarding",
    },
    {
      value: "1",
      label: "Wix dashboard where she edits the whole site",
    },
  ],
  testimonial: {
    text: "I cannot say enough wonderful things about Ayanna! She completely transformed the website for my nonprofit organization, Reading With Mrs. Richardson, and I was genuinely blown away by the final result! From the beginning, Ayanna understood exactly what I envisioned and brought it to life even better than I imagined. What truly set her apart was that she didn't simply complete the project. She went above and beyond by offering thoughtful recommendations, identifying opportunities for improvement, and sharing valuable insights on how to make our website more effective, engaging, and user-friendly. Her creativity, professionalism, attention to detail, and genuine investment in the success of our project were evident throughout the entire process. She listened, understood our mission, and created a website that beautifully represents who we are and the communities we serve. Ayanna didn't just build us a website. She helped elevate our organization's online presence!",
    attribution:
      "Carla Fields-Richardson, Founder, Reading With Mrs. Richardson",
  },
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "Reading With Mrs. Richardson is a Memphis literacy nonprofit founded by Carla Fields-Richardson, a journalist turned English teacher. It helps students in grades 5 to 8 become strong readers through small-group lessons, new books by diverse authors, and the history of their own city.",
        "Knowledge Keepers brings literacy instruction into schools. Rooted Readers puts free, new books into kids' hands. Memphis Made is her own workbook, built on Memphis history, and the organization also runs tutoring and Little Free Libraries around the county.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The old Wix site packed everything onto a few long pages. Her Impact page alone carried the schools, both programs, and dozens of partner logos in long blocks of small text, so a parent, a principal, and a sponsor all had to dig for their part.",
      ],
      bullets: [
        "Each program needed its own page and its own way in",
        "Her blog and forms lived in Wix, along with her domain and email, and had to stay there",
        "Old page and blog links were already shared and could not break",
        "A founder with no web team needed to keep everything current herself",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Leaving Wix would have dragged her blog and forms along with it. Instead I kept Wix as the back end and built the front end in code, so the site could look custom while Carla kept the dashboard she already used.",
      ],
      bullets: [
        "A homepage that says what she does and who it is for, with her numbers up front",
        "Knowledge Keepers and Rooted Readers side by side, switchable without leaving the page",
        "Her own words and photos kept, reorganized so each page answers one question",
        "Accessibility checked page by page on desktop and on a phone",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is built in Astro on Wix Headless and hosted by Wix. Every word and photo on the site is a row in the Wix CMS that Carla can edit. Events, partners, Little Free Libraries, board members, and impact numbers are each their own list, and one change to an impact number updates the homepage, Our Story, and the footer together. Past events leave the homepage on their own.",
        "Blog posts are still written in the Wix blog editor and styled to match the rest of the site, with photos and YouTube videos carried over. The three Get Involved forms land in Wix with an email alert for each. She received a guidebook for the jobs she does most and a ready-to-post social launch package.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "0 WCAG 2.1 AA violations across ten pages, on desktop and on a phone",
        "All 20 blog posts carried over, with old post links forwarding to their new addresses",
        "Old page addresses like Tutoring and Merchandise forward to their new homes",
        "Every word and photo editable from the Wix dashboard, with no code",
        "In her review, the founder said the finished site came out even better than she imagined",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "Small nonprofits usually have to choose between a template they can run and a custom site they can't. Wix Headless let Reading With Mrs. Richardson have both, so Carla can spend her time on students instead of on her website.",
        "Learn more and support the work at readingwithmrsrichardson.org.",
      ],
    },
  ],
};

export const aiForGirlsEnterpriseCaseStudy: CaseStudy = {
  slug: "ai-for-girls-enterprise",
  title: "AI for Girls Enterprise",
  subtitle:
    "How a nonprofit that teaches girls AI and business got a custom-coded site its founder runs from her own Wix dashboard, without losing a single link.",
  meta: [
    { label: "Client", value: "AI for Girls Enterprise" },
    { label: "Sector", value: "Nonprofit / Education" },
    { label: "Platform", value: "Astro on Wix Headless" },
    { label: "Engagement", value: "Pro Bono" },
    { label: "Timeline", value: "October to November 2026" },
    { label: "Status", value: "Delivered and Handed Off" },
  ],
  stats: [
    {
      value: "823",
      label: "pieces of copy the founder edits herself",
    },
    {
      value: "18",
      label: "days from first design directions to launch",
    },
    {
      value: "0",
      label: "old links broken at launch",
    },
  ],
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "AI for Girls Enterprise teaches girls AI and business, from kindergarten through college. Founder Mia Nixon runs workshops for high school and college students, a $1,000 annual scholarship for a graduating college woman in business or tech, and a Junior program for grades K-8 built around her children's book, The Balance of Brushes and Bytes.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The old Wix site had fallen behind the work. Two pages in the main menu, About and Events, returned errors. The only events listed were from summer 2024, and the donate page named one payment platform while its button went to another.",
      ],
      bullets: [
        "Community sign-up ran through a LinkedIn group, which requires members to be 16 or older, so the youngest girls could not join",
        "High school and college women and parents of younger girls all landed on the same page",
        "Mia had to keep running the site herself in Wix, with no developer on call",
        "Her Premium plan, domain, contacts and form history had to stay exactly where they were",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Three design directions went up as a live preview on day one. Mia picked a sponsor-first look for the main site and a storybook world for a separate Junior section. Every round of changes happened on that fast preview first, then the approved pages moved onto Wix and were checked against it at desktop and phone width.",
      ],
      bullets: [
        "A homepage for high school and college women, and a Junior section for grades K-8 with its own look",
        "Events split by grade, so a student picks high school or college and sees only her workshops",
        "Sign-ups that go through a parent or teacher email, never to kids directly",
        "Her forms left alone: her plan allowed four and she had four, so every new form files into her existing Contact Form with a subject naming where it came from",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is built in Astro on Wix Headless and was moved onto Mia's own Wix site through Wix's Headless Migration, so the domain switched with no DNS work. Every headline, paragraph, button, link and photo is a row in the Wix CMS, 823 in all, menu and footer included. While her text matches the approved copy, the page keeps its formatting. Once she rewrites a line, her version wins. Workshops and a Featured On slideshow are lists she fills in, and each stays hidden until it has an entry.",
        "A Junior printables shop reads her Wix Stores digital products and appears on its own when she adds the first one. Every form post is checked for same-site origin, size and rate. The launch had one surprise: a forgotten rule in her old Wix redirect manager sent the new Scholarship page to a 2024 page. I traced it, backed up all eight old rules, removed the one causing it, and pointed the others at real pages.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "823 editable rows across 11 pages, with her edits live in about a minute",
        "18 days from first design directions to launch",
        "Every old address from her sitemaps forwards to the right new page",
        "0 WCAG 2.2 AA violations on desktop and phone",
        "Same Premium plan, same domain, same forms and submission history",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "A nonprofit site has to keep working after the designer leaves. Building on Wix Headless gave AI for Girls Enterprise a custom site and kept every word of it in Mia's hands.",
        "Learn more and support the work at aiforgirlsenterprise.org.",
      ],
    },
  ],
};

export const empowerNorthEndCaseStudy: CaseStudy = {
  slug: "empower-north-end",
  title: "Empower North End CRM",
  subtitle:
    "How a multi-program nonprofit's Monday.com account went from a board for every program to one record per person, with 17 bilingual forms that file themselves and donor numbers that count only the people who showed up.",
  meta: [
    { label: "Client", value: "Empower North End" },
    { label: "Sector", value: "Nonprofit, Community Programs" },
    { label: "Team Size", value: "5" },
    { label: "Engagement", value: "Pro Bono via Catchafire" },
    { label: "Timeline", value: "October to November 2026" },
    { label: "Status", value: "Built in Sandbox, Awaiting Rollout" },
  ],
  stats: [
    {
      value: "~80 → 17",
      label: "Forms consolidated into bilingual versions",
    },
    {
      value: "5 hrs",
      label: "Volunteered start to finish",
    },
    {
      value: "$1,747",
      label: "Estimated value to the org (Catchafire estimate)",
    },
  ],
  gallery: [
    {
      src: "/projects/empower-north-end/bilingual-form.png",
      alt: "Save, Match, Grow application form with the title, description and first question in English and Spanish",
      caption: "Bilingual forms",
    },
  ],
  phases: [
    {
      id: "org",
      step: "01",
      title: "The Organization",
      paragraphs: [
        "Empower North End runs a lot of programs under one roof: a savings and financial education program, commercial kitchens for food entrepreneurs, small business coaching, workforce readiness, education, and volunteer events. Their forms run in English and Spanish, and people often come through more than one program.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "Every program had grown its own boards and forms in Monday.com, so the account mirrored the org chart instead of the people. Someone who took a financial class, rented kitchen time and later formed an LLC showed up on separate boards with no shared history, and answering a funder's question meant pulling from several boards.",
      ],
      bullets: [
        "About 80 forms, many duplicated as separate English and Spanish versions",
        "The same person copied across program boards, with no single history",
        "No clean way to count attendees separately from sign-ups for donor reports",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "I set it up like a doctor's office. Every person gets one chart, and every visit, class, call or milestone adds a dated line to it. Programs stop owning people and start adding to their history.",
        "All of it was built in a separate sandbox workspace with made-up people, so staff could click through and break things without touching the live account. Nothing on the real boards changes until the director signs off.",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "What I Built",
      bullets: [
        "A shared core: Contacts with one row per person, an Interactions log of every touchpoint, Organizations, and a Donors & Funders board with gift history and next steps",
        "17 forms with every question in English and Spanish, filed in their own folder under a Forms Directory that lists each link, owner and where its answers land",
        "An automation on 10 of those forms that links each submission to the right contact by email",
        "Event boards where only rows marked Attended create a touchpoint, so no-shows never count as people served",
        "Kitchen and small business trackers that log an LLC, EIN or license as a milestone the moment it changes to Yes",
        "A Person Timeline view, an Impact Dashboard, four duplicate-me templates, and a 28-slide walkthrough for staff",
        "No form asks for bank details, Social Security or tax ID numbers, door codes or photo IDs",
      ],
    },
    {
      id: "testing",
      step: "05",
      title: "Testing",
      paragraphs: [
        "Every automation was tested with throwaway rows before handoff. That caught one that logged EIN milestones with a blank outcome, which would have kept them out of the donor counts. It was fixed, tested again, and the test rows were deleted.",
      ],
    },
    {
      id: "results",
      step: "06",
      title: "Results",
      bullets: [
        "About 80 forms down to 17, each in both languages",
        "Any person's full history in one search instead of five boards",
        "Attendance and milestones log themselves, so staff enter something once",
        "A sandbox and walkthrough ready for staff review and a phased move-in, starting with Contacts",
        "Delivered in 5 volunteer hours, an estimated $1,747 the org keeps for programs",
      ],
    },
    {
      id: "why-it-matters",
      step: "07",
      title: "Why This Matters",
      paragraphs: [
        "In their own words on Catchafire, Empower said the project matters because it helps them tell the story of impact to their donors, and that the time saved goes back into planning programs, growing their numbers, and raising enough to hire beyond a team of five.",
        "Nonprofits usually have the data funders ask for. It's scattered across boards built one program at a time. Organizing around people instead of programs means the count of who was served, and what changed for them, comes from the work staff already do.",
      ],
    },
  ],
};

export const aspellServicesCaseStudy: CaseStudy = {
  slug: "aspell-services",
  title: "Aspell Services",
  subtitle:
    "How a service-disabled veteran-owned project management firm moved off WordPress to a faster, locked-down site built for the people who hire it, and went live with every old link still landing.",
  meta: [
    { label: "Client", value: "Aspell Services, Inc." },
    { label: "Sector", value: "Project Management / Government Contracting" },
    { label: "Location", value: "San Antonio, TX" },
    { label: "Platform", value: "Next.js on Cloudflare Workers" },
    { label: "Timeline", value: "October to December 2026" },
    { label: "Status", value: "Live in Production" },
  ],
  stats: [
    {
      value: "29",
      label: "old addresses redirected, every one still lands",
    },
    {
      value: "0",
      label: "third-party scripts or trackers",
    },
    {
      value: "6",
      label: "security headers on every response",
    },
  ],
  phases: [
    {
      id: "business",
      step: "01",
      title: "The Business",
      paragraphs: [
        "Aspell Services is a service-disabled veteran-owned firm, founded in 2012 and based in San Antonio, with offices in New York and Massachusetts. It places certified project managers and IT professionals with government agencies and companies, and runs cybersecurity, quality systems and team-building work.",
        "Much of its work comes through government contracting, so the people reading the site are often deciding who to hire or who to team with.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "The old WordPress site said what the firm did, but made a buyer work to see why it was the right pick.",
      ],
      bullets: [
        "On the homepage, services were a list of names with little behind them",
        "Certifications were a row of small logos with no explanation",
        "A Google tracking tag loaded on every visit",
        "Placeholder blog posts and empty pages were still in the sitemap",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Patrick picked one homepage direction over a photo-led version, and the full site grew from that choice. He sent three rounds of edits straight from the pages through a feedback portal, one ticket per change.",
      ],
      bullets: [
        "A homepage that leads with the people and the mission, not a slogan",
        "Every service on one grid, each linking to its own section",
        "Federal, state and local certifications in their own section, with the full list spelled out",
        "Four client reviews quoted word for word from the old site",
        "A capability statement PDF one click from every page",
        "The old site's accessibility statement and sitemap carried over",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is built in Next.js and runs on a Cloudflare Worker in the client's own Cloudflare account, deploying automatically from GitHub. It loads only its own files, enforced by a strict content security policy, with five more security headers on every response.",
        "Every address in the old WordPress sitemap redirects to its closest page on the new site, down to the individual service. The cutover changed only the website records, so the firm's Microsoft 365 email kept running the whole time.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "Live on December 2, 2026, six weeks after the first build",
        "All 29 old addresses tested live and landing on the right page",
        "No trackers and no third-party scripts",
        "Six security headers confirmed on the live domain",
        "Zero automated WCAG 2.2 AA violations across all 9 pages, desktop and mobile",
        "Email unaffected by the switch",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "A firm that sells project management and cybersecurity is judged by how its own house is kept. The site has to read clearly to a contracting officer and hold up to a basic security check.",
        "Everything lives in the client's own accounts, from the domain and hosting to the code, so the site keeps working whoever is at the keyboard.",
      ],
    },
  ],
};

export const weHaulItAllCaseStudy: CaseStudy = {
  slug: "we-haul-it-all",
  title: "We Haul It All",
  subtitle:
    "How a veteran-owned hauling company with 57 five-star Google reviews and no working website got a brand new, delivery-first site that sends every quote request to the owner's inbox.",
  meta: [
    { label: "Client", value: "We Haul It All LLC" },
    { label: "Sector", value: "Transportation / Hauling" },
    { label: "Location", value: "Tampa Bay, FL" },
    { label: "Platform", value: "Hand-coded on Cloudflare Workers" },
    { label: "Timeline", value: "October to November 2026" },
    { label: "Status", value: "Live in Production" },
  ],
  stats: [
    {
      value: "13 days",
      label: "from intake to launch",
    },
    {
      value: "0",
      label: "accessibility violations on every page",
    },
    {
      value: "0",
      label: "tracking scripts or cookies",
    },
  ],
  phases: [
    {
      id: "business",
      step: "01",
      title: "The Business",
      paragraphs: [
        "We Haul It All is a veteran-owned company in Tampa Bay, run by Cameron Hall. It moves equipment, materials and deliveries for homes and businesses, local and long distance, and also handles relocation and junk removal.",
        "Customers had already given it 5.0 stars across 57 Google reviews. What it did not have was a website.",
      ],
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      paragraphs: [
        "There was nothing to redesign. The reviews were doing the selling, but someone who read them and went looking for the business hit a dead end.",
      ],
      bullets: [
        "The old domain pointed at nothing, so there was no site at all",
        "The phone number on his Google profile was out of service",
        "People found him for junk removal, while he wanted to grow delivery and hauling",
        "One owner running jobs all day, with no time to manage a website",
      ],
    },
    {
      id: "approach",
      step: "03",
      title: "The Approach",
      paragraphs: [
        "Cameron got three real homepages he could click through on his own phone, with an honest trade-off under each. He picked one, and the full site grew from that choice.",
      ],
      bullets: [
        "A homepage that opens on a truck crossing a bridge at night, moving only when the visitor scrolls",
        "Services laid out as six lanes, including courier and medical supply runs, with relocation and junk removal on their own pages",
        "Five customer reviews quoted word for word, and claims he had not confirmed kept off the site",
        "Veteran-owned shown as a single dog tag hanging on a chain",
        "His own logo cleaned up and packaged with dark-background versions, a favicon set and usage rules",
      ],
    },
    {
      id: "system",
      step: "04",
      title: "The System",
      paragraphs: [
        "The site is hand-coded HTML, CSS and plain JavaScript, with no framework and no page builder. It runs on a Cloudflare Worker on the owner's own account, next to his domain.",
        "Quote requests are emailed to him through Resend from a business address on his domain, and mail sent to that address forwards to his inbox, so his personal email never appears on the site. Every response carries a strict content security policy and five more security headers. There were no job photos to work from, so the imagery is art-directed AI photography.",
      ],
    },
    {
      id: "results",
      step: "05",
      title: "Results",
      bullets: [
        "Live 13 days after the intake brief, on November 5, 2026",
        "Zero violations in an automated WCAG 2.1 A and AA scan of every page",
        "Quote requests reach the owner's inbox, confirmed with a delivered test lead",
        "Domain verified in Google Search Console, with all three main pages in the sitemap",
        "No trackers and no cookies",
      ],
    },
    {
      id: "why-it-matters",
      step: "06",
      title: "Why This Matters",
      paragraphs: [
        "A small service business earns its reputation on the job. Reviews do the selling, but only if the person reading them can find the business, see what it does and ask for a quote without hunting for it.",
        "Everything here lives in the owner's own accounts, from the domain and hosting to the email, so the site keeps working whether or not anyone logs in.",
      ],
    },
  ],
};

const caseStudies: Record<string, CaseStudy> = {
  [aspellServicesCaseStudy.slug]: aspellServicesCaseStudy,
  [weHaulItAllCaseStudy.slug]: weHaulItAllCaseStudy,
  [empowerNorthEndCaseStudy.slug]: empowerNorthEndCaseStudy,
  [aiForGirlsEnterpriseCaseStudy.slug]: aiForGirlsEnterpriseCaseStudy,
  [supplySaCaseStudy.slug]: supplySaCaseStudy,
  [rentalOpsCaseStudy.slug]: rentalOpsCaseStudy,
  [marigoldMediumCaseStudy.slug]: marigoldMediumCaseStudy,
  [letsAskSpiritCaseStudy.slug]: letsAskSpiritCaseStudy,
  [masterColorCaseStudy.slug]: masterColorCaseStudy,
  [supplySaWebsiteCaseStudy.slug]: supplySaWebsiteCaseStudy,
  [phillyPeaceCaseStudy.slug]: phillyPeaceCaseStudy,
  [candidExpressionsCaseStudy.slug]: candidExpressionsCaseStudy,
  [casaChocolatesCaseStudy.slug]: casaChocolatesCaseStudy,
  [readingWithMrsRichardsonCaseStudy.slug]: readingWithMrsRichardsonCaseStudy,
  [coldEmailPersonalizerCaseStudy.slug]: coldEmailPersonalizerCaseStudy,
  [proposalAutopilotCaseStudy.slug]: proposalAutopilotCaseStudy,
  [knowledgeAssistantCaseStudy.slug]: knowledgeAssistantCaseStudy,
  [cmmcDocumentationCaseStudy.slug]: cmmcDocumentationCaseStudy,
  [hvaResourceCenterCaseStudy.slug]: hvaResourceCenterCaseStudy,
};

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}
