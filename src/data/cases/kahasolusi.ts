import type { CaseStudy } from "@/data/works";

const img = (name: string, alt: string) => ({ src: `/works/kahasolusi/${name}.webp`, alt });

export const kahasolusi: CaseStudy = {
  timeline: "Aug — Dec 2025",
  sections: {
    tldr: {
      title: "I took a software house from pitch decks to a live website and CMS",
      body: [
        {
          kind: "brief",
          project:
            "A company profile website and CMS for PT Kaha Solusi Indonesia, a Yogyakarta software house that builds for universities, government offices and private companies.",
          problem:
            "Years of client work, but no website. Their track record was scattered across pitch decks, documents and WhatsApp threads, so a prospective client had nothing official to check, and every update meant editing files by hand.",
          opportunity:
            "Every one of their buyers asks the same thing before signing: have you solved this for someone like me? A portfolio that answers that in two clicks is a sales tool that keeps working between pitches.",
          solution:
            "As the team's UI/UX designer, I designed a public site built around proof (projects filtered by sector, each written up as a mini case study) and a 9-module CMS so the team updates everything without a developer, including a review flow that keeps spam off the homepage.",
          result:
            "Shipped and live at kahasolusi.com, built by the developers from my high-fidelity Figma prototype: 6 public pages and 9 CMS modules.",
        },
        {
          kind: "did",
          items: [
            { lead: "Defined who the site is for.", text: "Wrote 4 personas across Kahasolusi's client segments (academic, government, researcher, private) and set the north star every page was designed against." },
            { lead: "Broke down the brief.", text: "Mapped every feature in FigJam as public vs. admin, so no public section could ship without a CMS screen behind it." },
            { lead: "Designed the information architecture", text: "for both the public site and the CMS, alongside the team's SRS." },
            { lead: "Wireframed every page, then built the design system:", text: "colour tokens, type scale, buttons, cards and navigation variants, and took every screen to high fidelity." },
            { lead: "Solved a security risk with design.", text: "Designed a submit → admin-approve review flow with consent and a captcha, instead of publishing reviews instantly or locking them to admins." },
            { lead: "Handed off and followed through,", text: "working with the developers during the build so the live site matched the design." },
          ],
        },
      ],
    },
    background: {
      title: "The brief: a shop window that also sells",
      body: [
        "Kahasolusi (PT Kaha Solusi Indonesia) is a software house and IT consultancy in Sleman, Yogyakarta. They build websites, mobile apps and custom software, and consult on IT, for universities, central and regional government, and private companies.",
        "Until this project, their story lived in scattered places: a pitch deck, separate documents, WhatsApp and email threads. A prospective client had no official page to check their track record, and every update meant editing files by hand.",
        "So the brief had two halves. A public site that shows every project properly and works as a marketing tool, and a CMS so the team can keep it current without calling a developer.",
      ],
    },
    problem: {
      title: "Three kinds of client, one question: can I trust you?",
      body: [
        "I started with who actually decides to hire a software house. The answer split along the lines Kahasolusi already sells to: academic institutions, government offices and the private sector, which itself ranges from researchers on a grant to companies with an IT department. I wrote a persona for each.",
        {
          kind: "personas",
          items: [
            {
              name: "Prof. Rahmat Prasetyo",
              segment: "academic",
              role: "Head of IT, a university in Central Java",
              need: "A vendor that has worked with universities before, and support that answers after launch.",
              worry: "Old systems going down mid-semester, and student data leaking.",
            },
            {
              name: "Ratnasari Dewi",
              segment: "government",
              role: "Head of IT, a regional government office",
              need: "A government portfolio, and a team that understands regulation and procurement.",
              worry: "Public backlash if the project fails; vendors who don't get bureaucracy.",
            },
            {
              name: "dr. Amelia Rahardjo",
              segment: "researcher",
              role: "Doctor and PhD researcher",
              need: "A tool for sensitive medical data, at a researcher's budget.",
              worry: "A vendor who misreads medical terms, or leaks patient data.",
            },
            {
              name: "Budi Santoso",
              segment: "private",
              role: "IT Manager, a private company in Jakarta",
              need: "Clear specs, a fixed timeline and a partner for the long run.",
              worry: "Vendors who all promise the same thing; surprise costs.",
            },
          ],
          caption: "Summarised from my persona sheet.",
        },
        "Four different jobs, but the same underlying question: show me you've done this before, for someone like me.",
        { kind: "callout", label: "North star", icon: "sparkles", text: "How might we let a client find proof that Kahasolusi has solved a problem like theirs, in a couple of clicks?" },
        { kind: "figure", img: img("personas", "Four persona cards: an academic IT head, a government IT head, a doctor-researcher and a private-company IT manager"), caption: "The original persona sheet, made in Figma." },
      ],
    },
    process: {
      title: "How I took it from sticky notes to a working prototype",
      body: [
        { kind: "h3", n: "01", text: "Splitting features by who uses them" },
        "In FigJam I broke the brief into sticky notes: one colour for what visitors see, another for what admins manage. It made a quiet rule visible early. Every piece of public content needs an admin screen behind it, or it goes stale the week after launch.",
        { kind: "figure", img: img("feature-breakdown", "FigJam board with red sticky notes for public features and cyan notes for admin features"), caption: "My feature breakdown in FigJam. Public features in red, admin features in cyan." },

        { kind: "h3", n: "02", text: "Organising the site around proof" },
        "Alongside the team's requirements document (SRS), I turned the features into an information architecture. I gave the portfolio the most depth, because it's where the trust question gets answered: a filter for the three client types, and a project page that reads like a short case study, with client, system, tech stack, problem, solution and a gallery.",
        { kind: "visual", name: "kaha-sitemap", caption: "Information architecture of the public site and the CMS." },

        { kind: "h3", n: "03", text: "Wireframes first, then a design system" },
        "I wireframed every page in low fidelity before touching colour, so the team argued about structure, not style. Then I built a small design system (colour tokens, type scale, buttons, cards, navigation variants) and moved screen by screen into high fidelity.",
        {
          kind: "compare",
          before: { ...img("lofi-dashboard", "Low-fidelity wireframe of the CMS dashboard"), tag: "lo-fi" },
          after: { ...img("hifi-dashboard", "High-fidelity CMS dashboard with summary cards, a monthly visitor chart and visitors by province"), tag: "hi-fi" },
          caption: "The CMS dashboard. The summary cards and the visitor map were there from the first wireframe.",
        },
        {
          kind: "compare",
          before: { ...img("lofi-map", "Low-fidelity wireframe of a project map of Indonesia"), tag: "lo-fi" },
          after: { ...img("portfolio-map", "Built page showing a map of Indonesia with project locations"), tag: "built" },
          caption: "The project map: sketched in lo-fi, built as a map of where Kahasolusi has worked.",
        },

        { kind: "h3", n: "04", text: "The testimonial problem" },
        "Kahasolusi wanted clients to post reviews themselves. Great for trust, and an open door for abuse: bots, trolls, or a flood of fake one-star reviews overnight. An open form on a public site is also exactly where people try SQL injection. I weighed three options:",
        {
          kind: "options",
          items: [
            { title: "Reviews publish instantly", verdict: "dropped", note: "Fast, but one bad night of spam would sit on the homepage until someone noticed." },
            { title: "Only admins add testimonials", verdict: "dropped", note: "Safe, but it loses the point: reviews in the client's own words." },
            { title: "Clients submit, admins approve", verdict: "kept", note: "Anyone can write; nothing appears until an admin approves it in the CMS. The form also asks for consent and a captcha." },
          ],
        },
        {
          kind: "demo",
          name: "kaha-approve",
          label: "Demo of the Kahasolusi CMS Manajemen Feedback page: a client's feedback waits with the status Menunggu, the admin approves it, the status rolls to Tayang and the quote appears in the homepage testimonial card; Urungkan undoes it.",
          caption: "The review flow I designed: a client's review waits in the CMS, one approval puts it on the homepage, and undo is one click away.",
        },
      ],
    },
    product: {
      title: "What I designed: one site for clients, one CMS for the team",
      body: [
        "I made the public site lead with what the personas asked for: projects filtered by sector, the stack Kahasolusi works with, the team's experience, and a way to get in touch on every page (form, WhatsApp, email, LinkedIn).",
        { kind: "figure", frame: "browser", img: img("portfolio-grid", "Portfolio page with sector tabs and project cards"), caption: "The portfolio, filtered by sector: academic, government, private." },
        { kind: "figure", frame: "browser", img: img("testimonial-form", "Review form with name, company, email, message, consent checkbox and captcha"), caption: "The review form: details, message, consent and a captcha before anything is sent." },
        "Behind it, I gave every dynamic block on the site a home in the CMS: portfolio, technologies, clients, team, company profile, multimedia, contact CTAs and feedback. The dashboard opens with visitor analytics, including which provinces visitors come from, a direct read on where the next clients are.",
        {
          kind: "gallery",
          cols: 2,
          items: [
            { ...img("cms-portfolio", "CMS portfolio management table"), caption: "Portfolio management." },
            { ...img("cms-tech", "CMS technology management cards"), caption: "Technology management." },
          ],
        },
      ],
    },
    impact: {
      title: "From a pitch deck to a live domain",
      body: [
        "Kahasolusi now has an official home at kahasolusi.com that its own team can keep current, built from my designs. Every project, technology and team member is one CMS form away from the public site, and thanks to the approval flow I designed, reviews arrive pre-screened.",
      ],
      stats: [
        { value: "6", label: "public pages" },
        { value: "9", label: "CMS modules" },
        { value: "1", label: "approval between a review and the homepage" },
      ],
    },
    reflections: {
      title: "A security risk is a design problem too",
      body: [
        "The testimonial flow taught me that the safest answer (admins only) and the most open one (publish instantly) can both fail someone. The right answer was a flow, not a toggle.",
        "Splitting features by who uses them, before any wireframe, paid off later: no public section shipped without a way to manage it.",
        "If I did it again, I'd test the portfolio filter with real procurement staff from each sector. 'Academic, government, private' is how Kahasolusi sorts its work; I'm not yet sure it's how clients search for it.",
      ],
    },
  },
};
