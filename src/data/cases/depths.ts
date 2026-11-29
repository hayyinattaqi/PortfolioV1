import type { CaseStudy } from "@/data/works";

const img = (name: string, alt: string) => ({ src: `/works/depths/${name}.webp`, alt });

export const depths: CaseStudy = {
  timeline: "12-hour hackathon · Oct 2026",
  sections: {
    tldr: {
      title: "I made a 22-transaction game feel like one click, and we took 2nd place",
      body: [
        {
          kind: "brief",
          project:
            "Depths, a push-your-luck roguelike on Monad: pay 1 MON, descend floor by floor through monsters, treasure, traps and merchants, and after every floor choose to cash out or go deeper. Die, and your bag funds the next player's loot. Built by a team of three in 12 hours at Monad Blitz Jogja Vol. 2.",
          problem:
            "On-chain games usually feel slow. Every move means a wallet popup and a few seconds of waiting, and the tension that makes a game fun drains away between clicks.",
          opportunity:
            "Monad's ~400 ms blocks are fast enough for a turn-based game to feel real-time, if the interface stops asking for a popup on every move. A game lets judges feel that speed instead of being told about it.",
          solution:
            "As the team's full-stack developer, I built the game end to end from the browser to the chain: wallet connection, a one-popup entry that pays the fee and funds a browser session wallet, silent signing for every in-run action, and combat replayed instantly from the on-chain seed so players never stare at a spinner.",
          result:
            "2nd place and a $300 prize at Monad Blitz Jogja Vol. 2, and it's still live and playable at depths-monad.vercel.app. A run of ~22 transactions asks for exactly one wallet popup.",
        },
        {
          kind: "did",
          title: "What I built",
          items: [
            { lead: "Worked full stack in a 12-hour hackathon:", text: "the Next.js 15 + TypeScript client (wagmi, viem, RainbowKit, zustand) wired to the game's Solidity contract on Monad testnet." },
            { lead: "Cut ~22 wallet approvals per run down to 1.", text: "The entry popup pays 1 MON and tops up a browser session wallet that signs every in-run action silently, while payouts still go straight to the player's own wallet." },
            { lead: "Made the chain invisible.", text: "Combat replays in the browser from the on-chain seed before the transaction confirms, so the result appears without a loading state." },
            { lead: "Built the core play loop:", text: "wallet connection, floor-by-floor descent and the cash-out-or-go-deeper decision that the whole game builds up to." },
            { lead: "Shipped it to a live URL", text: "that judges could play on a real chain during the pitch, and that still runs today." },
          ],
        },
      ],
    },
    background: {
      title: "Twelve hours, one idea worth shipping",
      body: [
        "Depths was my second web3 project. Monad Blitz Jogja Vol. 2 ran for about twelve hours: meeting the other hackers, around six hours of hacking, then pitching on stage.",
        {
          kind: "gallery",
          items: [
            { ...img("team", "Three teammates in Monad bucket hats at the hackathon"), caption: "Team Depths: Aditya, Daffa and me." },
            { ...img("stage", "Hackathon hall with the Monad Blitz Jogja Vol. 2 screen on stage"), caption: "Waiting for the results." },
          ],
        },
        "While we were exploring ideas, my teammate Aditya pitched a simple pixel-art dungeon game. It clicked straight away: a game is the most honest way to show off a fast chain, because players feel latency instantly.",
      ],
    },
    problem: {
      title: "On-chain games usually feel slow",
      body: [
        "In most on-chain games, every action means a wallet popup and a few seconds of waiting. The tension that makes a game fun drains away between clicks.",
        "Monad has blocks of about 400 ms and sub-second finality: fast enough for a turn-based game to feel real-time, as long as the experience stops asking for a popup on every move.",
        { kind: "callout", label: "Our bet", icon: "flag", text: "Make the chain disappear: one wallet popup per run, and outcomes that land before you've finished blinking." },
      ],
    },
    process: {
      title: "We designed the tension. I hid the chain.",
      body: [
        { kind: "h3", n: "01", text: "A loop you understand in ten seconds" },
        "Our first audience was the judges and the crowd, so the rules had to fit in one breath: pay in, go down, decide, cash out or die. The 'cash out or go deeper' moment is the whole game. Everything else builds up to it.",
        { kind: "visual", name: "depths-loop" },

        { kind: "h3", n: "02", text: "Odds that feel fair, and are" },
        "Each floor rolls an encounter from a fixed table. The randomness comes from a block that doesn't exist yet when you commit to your move (a commit-reveal on the next block's hash), so nobody can predict it, us included, and no oracle is needed.",
        { kind: "visual", name: "depths-odds", caption: "The encounter table every floor rolls from." },

        { kind: "h3", n: "03", text: "My part: one popup per run" },
        "This was the piece I owned. A 10-floor run takes around 22 transactions, and asking for 22 approvals would kill the game. So I made entering the dungeon the only popup: it pays the 1 MON fee and tops up a browser session wallet with gas. That session key signs every in-run action silently, while payouts always go straight to the player's own wallet.",
        { kind: "visual", name: "depths-popups" },

        { kind: "h3", n: "04", text: "My part: never show a spinner" },
        "While a transaction confirms, the scene keeps moving: the hero steps into stance, torches flicker. I replay combat in the browser from the on-chain seed, using a TypeScript mirror of the contract logic, so the result appears without waiting on a loading state. As a team we wrote down four principles for the interface, and I built the client to keep them:",
        {
          kind: "points",
          numbered: true,
          items: [
            { icon: "heart", title: "Tension first", text: "The cash-out decision gets space, sound and a pause." },
            { icon: "bolt", title: "Show the speed", text: "Every transaction's latency is shown in milliseconds. That's Monad's story." },
            { icon: "wallet", title: "Money always visible", text: "The bag at stake and the pool you could win never leave the screen." },
            { icon: "eye", title: "Never blank", text: "Every pending state has an in-world animation, never a generic spinner." },
          ],
        },
      ],
    },
    product: {
      title: "Bayar masuk. Makin dalam, makin kaya.",
      body: [
        "The in-game copy is Indonesian, and the tagline is the whole pitch: pay in, the deeper you go the richer you get, but die and you lose it all.",
        { kind: "figure", frame: "browser", img: img("landing-full", "Depths landing page: pixel-art title, live prize pool, depth map of four tiers and how-to-play cards"), caption: "The landing page: the live prize pool, a depth map of the four tiers, and how to play in four cards." },
        { kind: "figure", frame: "browser", img: img("play", "Pixel-art dungeon scene with a knight and a Connect Wallet prompt"), caption: "/play: connect a wallet, then one popup to enter the dungeon." },
        {
          kind: "points",
          items: [
            { icon: "scale", title: "Always solvent", text: "The contract enforces balance ≥ pool + reserved + treasury. Loot per award is capped at 5% of the pool, and no admin can withdraw players' bags." },
            { icon: "code", title: "Parity-tested logic", text: "550 test vectors keep the TypeScript mirror identical to the Solidity logic; 100,000 simulated runs tuned the economy." },
            { icon: "replay", title: "Verifiable", text: "Every encounter and every fight can be replayed from the seed emitted on-chain." },
            { icon: "refresh", title: "Recoverable", text: "A run lives on-chain, so closing the tab doesn't lose it. The page rebuilds from the contract." },
          ],
        },
        { kind: "chips", label: "built with", items: ["Next.js 15", "TypeScript", "wagmi", "viem", "RainbowKit", "zustand", "Solidity", "Foundry", "Monad testnet"] },
      ],
    },
    impact: {
      title: "2nd place at Monad Blitz Jogja Vol. 2",
      body: [
        { kind: "figure", img: img("winners", "Announcement graphic: 2nd Place DEPTHS, with Aditya, Daffa and Hayyina holding the $300 prize board"), caption: "The announcement from UGM Blockchain Club." },
        "What I think won it: we demoed a decision, not a feature list, on a client that never made the judges wait. The judges watched a live 'cash out or go deeper' moment on a real chain, and it felt instant. Speed was Monad's story, and the game let them feel it instead of hearing about it.",
      ],
      stats: [
        { value: "2nd", label: "place" },
        { value: "$300", label: "prize" },
        { value: "12 h", label: "from idea to pitch" },
      ],
    },
    reflections: {
      title: "Let the audience feel the tech",
      body: [
        "A chart of transaction times would have said 'Monad is fast'. A game where you hesitate over a cash-out button made people feel it. I'll keep looking for the version of an idea that people experience, not read about.",
        "Under time pressure, one source of truth mattered most: the game's numbers lived in a single design spec that the contract and the TypeScript logic both followed, so three of us could build in parallel without the screen and the chain disagreeing.",
      ],
    },
  },
};
