import type { CaseStudy } from "@/data/works";

const img = (name: string, alt: string) => ({ src: `/works/ipal-gis/${name}.webp`, alt });

export const ipalGis: CaseStudy = {
  timeline: "Feb — May 2026",
  sections: {
    tldr: {
      title: "I put five thousand manholes on one public map",
      body: [
        {
          kind: "brief",
          project:
            "IPAL GIS, a web GIS for BPALPJK (Dinas PUP-ESDM D.I. Yogyakarta), the provincial office that maintains Yogyakarta's wastewater network: a public map plus a CMS for officers.",
          problem:
            "5,136 manholes and 337 pipe lines (about 135 km) were monitored by officers walking the city one asset at a time. Damage could sit unnoticed until the next round, citizens had no channel to report it, and repairs were documented by hand.",
          opportunity:
            "Thousands of people walk past those manholes every day. Give them a one-minute way to report, and the office gets early warnings from across the whole city.",
          solution:
            "As the team's only UI/UX designer, I designed both sides: a public map anyone can read at a glance and report from with no account, and a CMS where officers upload network data and take every complaint through a 4-step, fully documented repair workflow.",
          result:
            "Live on the provincial government's site, bpalpjk.jogjaprov.go.id. The whole network is on a public map, and repair documentation is now a by-product of doing the work, not a separate handwritten report.",
        },
        {
          kind: "did",
          items: [
            { lead: "Designed the map language:", text: "pipes coloured by condition, manholes as dots, and one legend shared by citizens and officers, so a report and a repair talk about the same thing." },
            { lead: "Designed the citizen report flow:", text: "tap the asset, Lapor Masalah, photo, captcha, ticket number. A 'my location' button means nobody needs to know an asset ID." },
            { lead: "Caught a flaw in my own first version", text: "and added a Peta Detail / Peta Simpel basemap switch, because thin pipes were hard to read over satellite imagery." },
            { lead: "Redesigned the complaint model,", text: "grouping reports by asset so one blocked manhole isn't reviewed a dozen times by the same officer." },
            { lead: "Designed the officer CMS:", text: "GeoJSON and shapefile upload with history, complaint management, and a 4-step repair workflow with a full status history." },
            { lead: "Led revisions with the client", text: "and worked with the developers through implementation, reworking data management, complaints and the landing page from the product owner's feedback." },
          ],
        },
      ],
    },
    background: {
      title: "A network you can't see is a network you can't watch",
      body: [
        "BPALPJK, the wastewater and construction services office under Dinas PUP-ESDM D.I. Yogyakarta, looks after the city's sewer pipes and manholes. Monitoring was manual: officers ran scheduled field checks, one manhole after another, and the records lived in different places.",
        "With thousands of assets spread across the city, a crack or a blockage could sit unnoticed until the next round reached it. And the people who walk past those manholes every day had no proper channel to report what they saw. Reports that did come in were rarely documented well enough to follow up.",
        "This was a coursework project run with BPALPJK as a real client, in a team of four: a project manager, me on UI/UX, and a front-end and a back-end developer.",
      ],
    },
    problem: {
      title: "Two users, one map",
      body: [
        "I designed for two people with very different jobs.",
        {
          kind: "points",
          items: [
            { icon: "users", title: "Citizens", text: "No login. They want to see the network around them, check an asset, and report a problem in a minute, with a photo as proof." },
            { icon: "shield", title: "Officers", text: "Logged in. They keep the network data current, verify every report, and record each repair from the first action to done." },
          ],
        },
        { kind: "callout", label: "North star", icon: "sparkles", text: "How might we turn thousands of passers-by into early warnings, without burying officers in noise?" },
      ],
    },
    process: {
      title: "How I designed it, then redesigned it",
      body: [
        { kind: "h3", n: "01", text: "A map you can read at a glance" },
        "I made colour carry the condition of every pipe: green for working, yellow for under repair, red for broken. Manholes are blue dots. Citizens and officers read the same legend, so a report and a repair talk about the same thing.",
        { kind: "visual", name: "ipal-legend", caption: "The map language: pipes coloured by condition, manholes as dots, and a choice of basemap." },

        { kind: "h3", n: "02", text: "One basemap wasn't enough" },
        "My first design used a satellite basemap only. It looked rich, but on a second look I realised many people just want to find their street, and thin coloured pipes are harder to read over satellite imagery. I added a map-type switch, Peta Detail and Peta Simpel, and explored where that control should sit among zoom and 'my location'.",
        { kind: "figure", img: img("map-config", "Mobile map screen next to explorations of map controls and a Peta Detail / Peta Simpel switch"), caption: "Exploring the map controls on mobile: zoom, my location, and the Detail / Simpel switch." },

        { kind: "h3", n: "03", text: "Reporting from where you stand" },
        "I started reporting on the map itself: tap the pipe or manhole, press Lapor Masalah, describe the problem, add a photo, answer a captcha, send. A 'my location' button jumps to the assets around you, so nobody needs to know an asset ID.",
        {
          kind: "compare",
          before: { ...img("report-early", "First design of the report page: a framed map and a form with reCAPTCHA"), tag: "first design" },
          after: { ...img("report-final", "Final report page: the map fills half the screen and the asset popup shows condition and risk"), tag: "final" },
          caption: "The report page, before and after my iteration. I gave the map half the screen, made the asset popup show its condition and risk class, and swapped the captcha for a simple sum.",
        },

        { kind: "h3", n: "04", text: "Rethinking the complaint ticket" },
        "I first modelled every report as its own ticket. Then I pictured a busy week: one blocked manhole could collect a dozen reports, and an officer would review the same problem a dozen times. So I changed the model. Complaints now gather on the asset: an officer opens MH-001, sees every report about it by ticket number, and accepts or rejects each one.",
        { kind: "visual", name: "ipal-tickets" },

        { kind: "h3", n: "05", text: "Revisions with the client" },
        "I walked the product owner through the screens, then reworked network data management, complaint management and the landing page from their feedback, including a history of every status change on a complaint.",
        { kind: "figure", img: img("revision-board", "Figma board titled REVISI with reworked data, complaint and landing page screens"), caption: "The revision round in Figma." },
      ],
    },
    product: {
      title: "What I designed: a public map, and a CMS that documents every repair",
      body: [
        {
          kind: "demo",
          name: "ipal-report",
          label: "Demo of the IPAL GIS Lapor Masalah page: a manhole is picked on the map, its ID and coordinates fill the form, a description, photo and captcha are added without an account, the report is sent and a ticket number appears.",
          caption: "The reporting flow from the final design: pick the asset on the map, describe the problem, add a photo, answer the sum, get a ticket. No account needed.",
        },
        { kind: "figure", frame: "browser", img: img("public-map", "Public map of Yogyakarta covered in green pipe lines, with filter and statistics panels and a search bar"), caption: "The public map: filter the network, open network statistics, search by pipe ID, street or coordinates." },
        { kind: "figure", frame: "browser", img: img("report-live", "Live report form next to the map"), caption: "Reporting a problem on the live site." },
        "Behind the login, officers manage the network itself. Instead of making them edit records one by one, I designed it so they upload a GeoJSON file (or a zipped shapefile) of pipes or manholes, and the public map redraws from it. Every upload stays in a history.",
        { kind: "figure", frame: "browser", img: img("geojson-upload", "Upload GeoJSON dialog over the network data table"), caption: "Uploading network data." },
        "Each complaint then moves through a four-step workflow I designed, and every step leaves a record: who verified it, the first action, progress notes and photos during the repair, and the closing note. The asset's status on the public map changes with it.",
        {
          kind: "flow",
          steps: [
            { icon: "search", label: "Verify report", note: "accept or reject", tone: "accent" },
            { icon: "flag", label: "First action", note: "initial assessment", tone: "muted" },
            { icon: "tools", label: "Repair", note: "progress notes & photos", tone: "warn" },
            { icon: "check", label: "Done", note: "asset status updated", tone: "ok" },
          ],
          branch: { from: 0, icon: "x", label: "Rejected", note: "closed with a reason", tone: "bad" },
          caption: "The handling workflow for every complaint.",
        },
        { kind: "figure", frame: "browser", img: img("complaint-detail", "Complaint detail with asset info, related complaints and the handling workflow"), caption: "Complaint detail: the asset, its related complaints, and the workflow." },
      ],
    },
    impact: {
      title: "Repairs that leave a paper trail, without the paper",
      body: [
        "Officers used to write repair documentation by hand. In my design, the documentation is the workflow itself: verifying, acting on and closing a complaint records it, with photos, as it happens.",
        "And the network is public. Anyone in Yogyakarta can see the pipes under their street and report a problem straight to the office that fixes it.",
      ],
      stats: [
        { value: "5,136", label: "manholes mapped" },
        { value: "337", label: "pipe lines" },
        { value: "135.6 km", label: "of network" },
      ],
    },
    reflections: {
      title: "A good revision is a design decision, not a defeat",
      body: [
        "Two of my biggest changes, the basemap switch and complaints grouped by asset, came from looking at my own first version again and asking who it would fail. I've learnt to schedule that second look instead of hoping for it.",
        "Designing for a government office also meant designing for the people who maintain it: officers who aren't GIS specialists. Uploading a file and watching the map redraw is about as much GIS as anyone should need.",
      ],
    },
  },
};
