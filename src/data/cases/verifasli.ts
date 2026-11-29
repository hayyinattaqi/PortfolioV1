import type { CaseStudy } from "@/data/works";

export const verifasli: CaseStudy = {
  timeline: "Hackathon build week · 2026",
  sections: {
    tldr: {
      title: "I built, solo, a way to make stolen goods impossible to sell",
      body: [
        {
          kind: "brief",
          project:
            "VerifAsli, an on-chain ownership registry for phones, laptops, bikes and cameras, with a QR tag any second-hand buyer can scan. Built for GirlsMeetTech's Build Week Hackathon Vol.2 (RWA track) on BOT Chain.",
          problem:
            "In Indonesia, stolen goods are resold through the same channels as honest used ones (Facebook Marketplace, OLX, phone counters, buy-and-sell groups), and a buyer meeting a stranger for cash on delivery has no way to check where an item came from.",
          opportunity:
            "Thieves don't keep what they steal, they sell it. Take away the resale market and theft stops paying, something a lost-and-found reward never could.",
          solution:
            "I reframed the brief from 'return lost items' to 'make stolen items impossible to sell': register an item to your wallet, tag it with a QR, and mark it stolen with one permanent, public transaction that any buyer can check without a wallet.",
          result:
            "Built entirely by me in one build week and deployed to BOT Chain mainnet, live at verifasli.website. It was my first hackathon and my first dApp, and it launched me into web3: my next project, Depths, won 2nd place at Monad Blitz.",
        },
        {
          kind: "did",
          title: "What I did (all of it)",
          items: [
            { lead: "Owned it end to end, solo:", text: "the idea, the product design, the smart contract, the front end and the deployment." },
            { lead: "Reframed the problem.", text: "Threw away my first lost-and-found idea after asking who it actually helps, and designed for blocking resale instead." },
            { lead: "Wrote and deployed the Solidity contract", text: "to BOT Chain mainnet, after testing every action on testnet, including a wallet-free check in an incognito window." },
            { lead: "Designed privacy in from the start.", text: "IMEIs and serials are hashed with keccak256 in the browser, so only the hash goes on-chain, and duplicates are still blocked." },
            { lead: "Built the whole front end", text: "as a single HTML file with ethers.js and qrcode.js: no build step, no backend, hosted on GitHub Pages under a custom domain." },
            { lead: "Learned web3 from zero within the week,", text: "using Claude as a pair programmer, and shared the build journey publicly on X." },
          ],
        },
      ],
    },
    background: {
      title: "My first hackathon, in a field I'd never touched",
      body: [
        "I joined GirlsMeetTech's web3 hackathon knowing nothing about blockchain. Somewhere during build week it stopped being intimidating and started being fun: building with a concept I'd never used turned out to be the fastest way to learn it.",
        "I wanted the idea to be about something real and local. In Indonesia, used phones, laptops, bikes and cameras change hands every day on Facebook Marketplace, OLX, at phone counters and in community buy-and-sell groups. Stolen goods move through the same channels, and a buyer meeting a stranger for cash on delivery has no easy way to check where an item came from.",
      ],
    },
    problem: {
      title: "The real problem isn't lost items",
      body: [
        "My first instinct was a lost-and-found: register your item, and whoever finds it returns it for a reward. Then I asked who that actually helps. A thief doesn't 'find' a phone; they sell it, and a small reward never beats the resale price.",
        { kind: "callout", label: "The reframe", icon: "refresh", text: "Not 'how do lost items get back to their owners?' but 'how do we make stolen items impossible to sell?'" },
        "If a buyer can check an item's status before paying, the thief loses their market, not just a reward. So the incentive in VerifAsli isn't money. It's transparency.",
        {
          kind: "options",
          items: [
            { title: "Reward whoever returns it", verdict: "dropped", note: "Too small to compete with resale, and it does nothing to stop the sale." },
            { title: "A central database of stolen items", verdict: "dropped", note: "Someone has to run it, and a record can be quietly edited or deleted." },
            { title: "A public, permanent on-chain status", verdict: "kept", note: "Nobody can erase a stolen report, the thief included, and anyone can read it without an account." },
          ],
        },
      ],
    },
    process: {
      title: "How I kept it to one flow and five actions",
      body: [
        "I designed VerifAsli around a single main flow, and made each step a single action.",
        {
          kind: "flow",
          steps: [
            { icon: "doc", label: "Register", note: "connect wallet, name it, enter the IMEI or serial", tone: "muted" },
            { icon: "qr", label: "Attach", note: "print the QR tag, stick it on", tone: "muted" },
            { icon: "warn", label: "Report stolen", note: "one transaction, permanent", tone: "bad" },
            { icon: "scan", label: "Check", note: "scan before buying, no wallet needed", tone: "ok" },
            { icon: "swap", label: "Transfer", note: "a legit sale moves it to the buyer", tone: "accent" },
          ],
        },
        { kind: "visual", name: "verif-tag", caption: "What a buyer sees on scanning: clean, or reported stolen." },

        { kind: "h3", text: "Keeping IMEIs off a public ledger" },
        "A blockchain is public forever, and an IMEI is personal. So I made sure the serial number never leaves the browser in plain text: it's hashed with keccak256 first, and my contract only stores the hash. That's enough to stop the same item being registered twice, and it reveals nothing about it.",
        { kind: "visual", name: "verif-hash" },

        { kind: "h3", text: "Keeping the build small" },
        "I wrote the contract in Solidity and deployed it from Remix. The whole front end is one HTML file using ethers.js and qrcode.js: no build step, no backend, hosted on GitHub Pages under a custom domain. I used Claude as a pair programmer to learn the web3 parts faster, and tested every action on testnet, including opening an item page in an incognito window with no wallet, before deploying to mainnet.",
      ],
    },
    product: {
      title: "Tag it. Prove it's yours.",
      body: [
        { kind: "figure", frame: "browser", img: { src: "/works/verifasli/cover.webp", alt: "VerifAsli homepage: 'Tag it. Prove it's yours.' with a register form and how-it-works steps" }, caption: "verifasli.website: register an item on the left, how it works on the right." },
        {
          kind: "points",
          items: [
            { icon: "qr", title: "For owners", text: "Register in one form, and get an item ID and a printable QR tag." },
            { icon: "scan", title: "For buyers", text: "Scan before you pay. A clean item shows its record; a stolen one says so." },
            { icon: "swap", title: "For honest sellers", text: "Transfer ownership on-chain, so the item keeps a clean, provable history." },
            { icon: "globe", title: "For everyone", text: "Read straight from the chain: no wallet, no sign-up." },
          ],
        },
        { kind: "chips", label: "built with", items: ["Solidity ^0.8.20", "BOT Chain", "ethers.js", "qrcode.js", "GitHub Pages"] },
      ],
    },
    impact: {
      title: "A first dApp that actually works",
      body: [
        "I took VerifAsli from a blank page to BOT Chain mainnet in one build week. It's live at verifasli.website, with the source on GitHub. I shared the build journey as I went, on X at @VerifAsli.",
        "What I kept: a working dApp, a field I want to go much deeper into, and a lot of gratitude for the people who got me to take the first step. My next web3 project, Depths, took 2nd place at Monad Blitz.",
      ],
    },
    reflections: {
      title: "Reframe before you build",
      body: [
        "The most valuable hour of the week was the one where I threw the lost-and-found idea away. The code got simpler because the question got sharper: one flow, five actions, one public status.",
        "Web3 also gave me a privacy habit I'll keep everywhere: assume whatever you store is public, and store only what you must.",
      ],
    },
  },
};
