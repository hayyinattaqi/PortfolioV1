"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { scrollToTarget } from "@/components/SmoothScroll";
import { GIST_KEY, useGist } from "@/components/GistMode";
import { StatusChip } from "@/components/Inspector";
import { ResumeButton } from "@/components/Resume";

/** `story`: only in the whole story, hidden in the gist */
const items: { id: string; label: string; story?: boolean }[] = [
  { id: "about", label: "About" },
  { id: "works", label: "Work" },
  { id: "experience", label: "Experience" },
  // { id: "gallery", label: "Design", story: true }, // hidden with the gallery
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { gist } = useGist();
  const [pastIntro, setPastIntro] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const intro = document.getElementById("intro");
      const end = intro ? intro.offsetTop + intro.offsetHeight - window.innerHeight * 1.02 : 0;
      setPastIntro(window.scrollY > end);
      let current = "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.offsetParent !== null && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [gist]);

  const showSections = pastIntro || gist;
  const visibleItems = items.filter((it) => !(gist && it.story));
  const [menu, setMenu] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      {/* once the page is reading as a page (or the phone menu is open), the header gets its own ground so content never runs through it */}
      <div
        aria-hidden
        className={`absolute inset-x-0 -top-3 h-[64px] border-b border-line bg-paper transition-opacity duration-300 md:-top-4 md:h-[76px] ${
          showSections || menu ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2">
        <div className="flex items-center gap-4">
        <button
          onClick={() => scrollToTarget(0)}
          className="pointer-events-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-paper text-[15px] font-bold leading-none tracking-[-0.04em] text-ink transition-colors hover:border-ink"
          aria-label="Back to top"
        >
          HA
        </button>
          <StatusChip />
        </div>

        <AnimatePresence>
          {showSections && (
            <motion.nav
              aria-label="Sections"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="pointer-events-auto hidden min-w-0 md:block"
            >
              <div className="flex items-center gap-0.5 rounded-full border border-line bg-paper p-1">
                {visibleItems.map((it) => (
                  <button
                    key={it.id}
                    onClick={() => scrollToTarget(`#${it.id}`)}
                    className="relative shrink-0 rounded-full px-3 py-1.5 text-sm text-ink-2 transition-colors hover:text-ink"
                    aria-current={active === it.id ? "true" : undefined}
                  >
                    {active === it.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-paper-2 ring-1 ring-inset ring-line"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className={`relative ${active === it.id ? "text-ink" : ""}`}>{it.label}</span>
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <GistToggle active={active} />
        <PhoneMenu open={menu} setOpen={setMenu} items={visibleItems} active={active} />
      </div>
    </header>
  );
}

/** Phones only: a burger that drops the section list (and the résumé) under the header band. */
function PhoneMenu({
  open,
  setOpen,
  items,
  active,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  items: { id: string; label: string }[];
  active: string;
}) {
  const btn = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    // the menu belongs to phones: close it if the window grows past md
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, setOpen]);

  const go = (id: string) => {
    setOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <div className="md:hidden">
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="pointer-events-auto relative grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink transition-colors before:absolute before:-inset-1 before:content-[''] active:border-ink"
      >
        <span aria-hidden className="relative block h-3 w-[18px]">
          <span
            className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
              open ? "top-[5px] rotate-45" : "top-0.5"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
              open ? "top-[5px] -rotate-45" : "top-[8px]"
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* tap anywhere outside to close */}
            <motion.div
              key="scrim"
              aria-hidden
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto fixed inset-x-0 bottom-0 top-[64px] bg-ink/25"
            />
            <motion.nav
              key="panel"
              id={panelId}
              aria-label="Sections"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto fixed inset-x-0 top-[64px] border-b border-line bg-paper px-5 pb-7 pt-3"
            >
              <ul className="divide-y divide-line">
                {items.map((it, i) => {
                  const on = active === it.id;
                  return (
                    <motion.li
                      key={it.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <button
                        type="button"
                        onClick={() => go(it.id)}
                        aria-current={on ? "true" : undefined}
                        className="flex w-full items-center justify-between py-3.5 text-left"
                      >
                        <span className={`display text-[2rem] ${on ? "text-ink" : "text-ink-2"}`}>{it.label}</span>
                        {on && <span aria-hidden className="h-2 w-2 rounded-full bg-lily" />}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
              <ResumeButton className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-paper transition-colors active:bg-lily-ink">
                Resume
              </ResumeButton>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Segmented switch: "the whole story" ↔ "the gist". */
export function GistToggle({
  active,
  note = "skips the intro · trims the long reads",
}: {
  active?: string;
  note?: string;
}) {
  const { gist, setGist, ready } = useGist();
  const [hint, setHint] = useState(false);
  const [peek, setPeek] = useState(false);
  const tipId = useId();
  const peekTimer = useRef<number | null>(null);

  // first-time visitors get one gentle peek at the tooltip so it's discoverable
  useEffect(() => {
    if (!ready) return;
    let chosen = false;
    try {
      chosen = localStorage.getItem(GIST_KEY) !== null;
    } catch {
      /* ignore */
    }
    // only where there is room for it (it would cover content on phones)
    if (chosen || gist || !window.matchMedia("(min-width: 768px)").matches) return;
    const on = window.setTimeout(() => setPeek(true), 1800);
    peekTimer.current = window.setTimeout(() => setPeek(false), 6300);
    return () => {
      window.clearTimeout(on);
      if (peekTimer.current) window.clearTimeout(peekTimer.current);
    };
  }, [ready, gist]);

  const choose = (v: boolean) => {
    setPeek(false);
    if (v === gist) return;
    setGist(v);
    // layout above the reader changes height (intro collapses/expands): keep them where they were
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (active && document.getElementById(active)?.offsetParent) scrollToTarget(`#${active}`, { immediate: true });
        else if (window.scrollY < window.innerHeight * 3) scrollToTarget(0, { immediate: true });
      }),
    );
  };

  const showTip = (hint || peek) && !gist;

  return (
    <div
      className="pointer-events-auto relative hidden shrink-0 md:block"
      onPointerEnter={() => setHint(true)}
      onPointerLeave={() => setHint(false)}
      onFocus={() => setHint(true)}
      onBlur={() => setHint(false)}
    >
      <div
        role="group"
        aria-label="Reading mode"
        aria-describedby={tipId}
        className="relative flex items-center rounded-full border border-line bg-paper p-1"
      >
        {[
          { v: false, label: "the whole story", short: "story" },
          { v: true, label: "the gist", short: "gist" },
        ].map((o) => {
          const on = gist === o.v;
          return (
            <button
              key={o.label}
              onClick={() => choose(o.v)}
              aria-pressed={on}
              className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${on ? "text-paper" : "text-ink-2 hover:text-ink"}`}
            >
              {on && (
                <motion.span
                  layoutId="gist-thumb"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative hidden sm:inline">{o.label}</span>
              <span className="relative sm:hidden">{o.short}</span>
            </button>
          );
        })}
      </div>

      <div
        id={tipId}
        role="tooltip"
        className={`absolute right-1 top-full mt-2.5 w-max origin-top-right rounded-md border border-line bg-paper px-3.5 py-2.5 shadow-[0_12px_28px_-16px_rgba(20,20,20,0.35)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
          showTip ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-1 scale-95 opacity-0"
        }`}
      >
        <span aria-hidden className="absolute -top-[5px] right-8 h-2.5 w-2.5 rotate-45 border-l border-t border-line bg-paper" />
        <p className="text-sm text-ink">
          short on time? <span className="font-semibold text-lily-ink">here&apos;s the gist</span>
        </p>
        <p className="mono-data mt-1 text-[11px] text-ink-3">{note}</p>
      </div>
    </div>
  );
}
