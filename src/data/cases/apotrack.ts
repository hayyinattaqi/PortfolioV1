import type { CaseStudy } from "@/data/works";

const img = (name: string, alt: string) => ({ src: `/works/apotrack/${name}.webp`, alt });

export const apotrack: CaseStudy = {
  timeline: "Nov 2026 · mid-semester project",
  sections: {
    tldr: {
      title: "I'm taking a clinic's medicine stock out of the ledger and onto one dashboard",
      body: [
        {
          kind: "brief",
          project:
            "Apotrack, a web app for clinic staff to record medicine stock per batch, log stock in and out, and see on one dashboard what's about to expire, what already has, and what's running low.",
          problem:
            "A relative of mine, a doctor with a private practice, tracks stock and expiry dates in a handwritten ledger. A ledger records what happened but can't warn: a batch expiring next month hides inside a healthy-looking total, and low stock only shows up when the shelf is empty.",
          opportunity:
            "Expired stock is wasted money, and an empty shelf is a patient you can't treat. A small clinic doesn't need more record-keeping; it needs a system that tells it what to act on today.",
          solution:
            "I designed and built it solo, full stack: a Vue 3 front end on a Laravel 12 API that tracks stock per batch, refuses dangerous stock-outs (expired, or more than a batch holds), and opens on a dashboard of exactly what needs attention.",
          result:
            "The core loop works end to end and runs from one Docker Compose file, with CI/CD that tests, smoke-tests and publishes images on every change. Still building: next is testing it with the clinic it was made for.",
        },
        {
          kind: "did",
          title: "What I did (solo, full stack)",
          items: [
            { lead: "Found a real problem and reframed it:", text: "from a clinic's handwritten ledger, and from counting stock per medicine to tracking it per batch, where expiry actually happens." },
            { lead: "Designed the safety rules", text: "the API enforces: unique batch numbers, future expiry dates, no dispensing from expired batches or beyond what's left, and no deleting a medicine that still has stock." },
            { lead: "Designed and built 6 Vue 3 views,", text: "including stock in/out forms with live preview cards that show the result before anything is saved." },
            { lead: "Built the Laravel 12 REST API", text: "with 8 endpoints, Sanctum token auth and MySQL 8.4, plus a stock-card history that can't be edited or deleted." },
            { lead: "Set up the whole delivery pipeline:", text: "Docker Compose for 3 services, and GitHub Actions that runs backend tests and a front-end build on every PR, smoke-tests the full stack and publishes images to GHCR." },
          ],
        },
      ],
    },
    background: {
      title: "A ledger can't warn you",
      body: [
        "In my relative's practice, every box of medicine that comes in is written down by hand, and so is every box that goes out. The ledger knows what happened. It can't tell you what's about to happen: which batch expires next month, or that you're down to the last strip of an antibiotic.",
        "Expired stock is wasted money, and an empty shelf is a patient you can't treat. Today, both only show up if someone re-reads the whole book.",
      ],
    },
    problem: {
      title: "Stock is counted per medicine, but it expires per batch",
      body: [
        "'How much paracetamol do we have?' turned out to be the wrong question. Paracetamol from three deliveries has three expiry dates. If the record only keeps a total, a batch that expires next month hides inside a healthy-looking number.",
        { kind: "callout", label: "Design principle", icon: "shield", text: "Make the dangerous thing impossible, not just discouraged: you can't give out an expired batch, and you can't give out more than a batch holds." },
      ],
    },
    process: {
      title: "How I built it: rules first, screens second",
      body: [
        { kind: "h3", n: "01", text: "Modelling batches" },
        "I modelled every stock-in as a batch with its own number (unique per medicine) and an expiry date that must be after today. Stock-out takes from a batch the staff choose: the person holding the box decides, and the system checks.",
        { kind: "visual", name: "apo-stockout", caption: "Try the stock-out rules. The real form and API behave the same way." },

        { kind: "h3", n: "02", text: "Show the result before it's saved" },
        "A wrong number in a ledger can be crossed out. In an app it quietly becomes the truth. So I gave both forms a preview card beside them that updates as you type. Stock in shows the batch exactly as it will be recorded. Stock out does the sum for you: what's left now, minus what goes out, equals what's left after.",
        { kind: "figure", frame: "browser", img: img("obat-masuk", "Stock-in form for Dexamethasone with a preview card: batch DX-2026-12, expiry 27 Jan 2027, starting stock 200 tablets"), caption: "Stock in: the card on the right shows the batch exactly as it will be recorded." },
        { kind: "figure", frame: "browser", img: img("obat-keluar", "Stock-out form listing two batches, the near-expiry one selected, with a preview card: 200 left, minus 10, 190 after"), caption: "Stock out: only batches that can be given out are listed, the one expiring first is flagged, and the card does the sum." },

        { kind: "h3", n: "03", text: "A dashboard that answers 'what needs attention today?'" },
        "I didn't make the dashboard summarise everything. It lists the three things a clinic has to act on: batches expiring within 90 days (give these out first), expired batches (can't be dispensed), and medicines at or below their minimum stock.",
        { kind: "visual", name: "apo-dashboard", caption: "The dashboard, recreated with the app's own colour tokens and sample data." },

        { kind: "h3", n: "04", text: "Keep the ledger, lose the paper" },
        "The handwritten book had one thing right: nothing in it disappears. So I designed History as a stock card, in the same columns a clinic already knows: time, medicine, batch, in, out, what's left in that batch, who did it, and a note. Transactions can't be edited or deleted; a mistake is fixed by a new transaction, the way an accountant would.",
        { kind: "figure", frame: "browser", img: img("riwayat", "History screen: a stock transaction card with columns for time, medicine, batch, in, out, remaining, staff and note"), caption: "History: the paper stock card, kept as a record nobody can quietly rewrite." },

        { kind: "h3", n: "05", text: "Built like a real product" },
        "I containerised the whole system so it starts with one docker compose up: three services, talking by name on the Compose network.",
        {
          kind: "flow",
          steps: [
            { icon: "code", label: "Vue 3 + Vite", note: "6 views, served by Nginx on :8080", tone: "ok" },
            { icon: "server", label: "Laravel 12 API", note: "Sanctum tokens, on :8000", tone: "muted" },
            { icon: "table", label: "MySQL 8.4", note: "data kept in a named volume", tone: "muted" },
          ],
        },
        "Then I set up CI/CD: every push and pull request runs the backend tests and a front-end build in GitHub Actions. Changes reach main only through a pull request that passes; a push to main smoke-tests the whole Compose stack, then publishes both images to GitHub Container Registry.",
        {
          kind: "flow",
          steps: [
            { icon: "swap", label: "Pull request", tone: "muted" },
            { icon: "check", label: "backend-test", note: "php artisan test", tone: "muted" },
            { icon: "code", label: "frontend-build", note: "npm run build", tone: "muted" },
            { icon: "play", label: "Smoke test", note: "the full Compose stack", tone: "warn" },
            { icon: "rocket", label: "Publish", note: "images to ghcr.io", tone: "ok" },
          ],
          caption: "The CI/CD pipeline.",
        },
      ],
    },
    product: {
      title: "Six screens, one job each",
      body: [
        { kind: "figure", frame: "browser", img: img("obat", "Medicine list with code, name, unit, total stock and minimum stock; most rows flagged Menipis in red"), caption: "Medicines: total stock is counted only from batches that haven't expired, and anything at or under its minimum is flagged Menipis right beside the number." },
        {
          kind: "points",
          numbered: true,
          items: [
            { icon: "lock", title: "Login", text: "Token-based. Every endpoint except login needs the token." },
            { icon: "chart", title: "Dashboard", text: "Near-expiry, expired and low-stock, each with a count." },
            { icon: "search", title: "Medicines", text: "Search by code or name; total stock from unexpired batches, with a low-stock flag." },
            { icon: "arrowsIn", title: "Stock in", text: "Creates a batch with its own number and expiry, previewed before saving." },
            { icon: "arrowsOut", title: "Stock out", text: "Only batches that can be given out; the remainder previewed before saving." },
            { icon: "history", title: "History", text: "A stock card of every movement, filterable by in and out, never editable." },
          ],
        },
        "A medicine that still has batches can't be deleted (the API answers 409), so the history never loses its subject.",
        { kind: "chips", label: "built with", items: ["Vue 3", "Vite", "Vue Router", "Axios", "Laravel 12", "Sanctum", "MySQL 8.4", "Docker", "GitHub Actions"] },
      ],
    },
    impact: {
      title: "Status: still building",
      body: [
        "Apotrack is coursework in progress, built entirely by me. The core loop works end to end: stock in by batch, stock out with guards, a dashboard that warns, all running from one Compose file with CI on every change.",
        "Next is putting it in front of the person it was built for, and finding out which of my assumptions about a small clinic's day are wrong.",
      ],
      stats: [
        { value: "6", label: "views" },
        { value: "8", label: "API endpoints" },
        { value: "68", label: "commits so far" },
      ],
    },
    reflections: {
      title: "The best UI is a rule nobody has to remember",
      body: [
        "Most of Apotrack's safety lives in the API, not on the screen: the form helps, but the server refuses. Designing the rules first made the screens simpler, because each one only has to make the right action obvious.",
        "Working solo across the stack, I kept the habits I'd use in a team: tests, pull requests into main, a pipeline that blocks broken changes. They cost an hour up front and saved me every evening after.",
      ],
    },
  },
};
