import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { works } from "@/data/works";
import { StatusBadge, TypeTags } from "@/components/WorkCard";
import { AsciiTexture, Reveal } from "@/components/ui";
import { tintFor } from "@/lib/tint";
import { GistToggle } from "@/components/Nav";
import CaseBody from "@/components/CaseBody";
import { Arrow } from "@/components/Icon";
import { GithubMark, Icon } from "@/components/icons";
import { SplitText } from "@/components/motion";

const withCase = works.filter((w) => w.caseStudy);

export function generateStaticParams() {
  return withCase.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = works.find((x) => x.slug === slug);
  return { title: w ? `${w.title} — Hayyina` : "Work — Hayyina", description: w?.summary };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = withCase.findIndex((w) => w.slug === slug);
  if (idx < 0) notFound();
  const work = withCase[idx];
  const prev = withCase[(idx - 1 + withCase.length) % withCase.length];
  const next = withCase[(idx + 1) % withCase.length];

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-4">
          <Link href="/#works" className="inline-flex items-center gap-1.5 text-sm text-ink-2 transition-colors hover:text-ink">
            <Arrow dir="left" /> Back to work
          </Link>
          <GistToggle note="just the tl;dr and the impact" />
        </div>
      </header>

      {/* hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-8 md:pt-20">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge work={work} />
            <TypeTags tags={work.tags} />
            <span className="mono-data text-ink-3">{work.year}</span>
          </div>
          <SplitText as="h1" text={work.title} className="display mt-5 max-w-4xl text-[clamp(3rem,8vw,6rem)]" delay={0.1} />
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">{work.summary}</p>
          {work.links?.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {work.links.map((l) =>
                l.kind === "live" ? (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-lily-ink"
                  >
                    <Icon name="globe" className="text-[17px]" />
                    Visit live site
                    <Icon name="link" className="text-[15px] opacity-70" />
                  </a>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-inset ring-ink/25 transition-colors hover:bg-paper-2 hover:ring-ink/50"
                  >
                    <GithubMark className="text-[17px]" />
                    View on GitHub
                    <Icon name="link" className="text-[15px] opacity-60" />
                  </a>
                ),
              )}
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.15}>
          {work.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={work.cover} alt="" className="mt-10 w-full rounded-md" />
          ) : (
            <AsciiTexture glyph={work.glyph} tint={tintFor(work.accent)} className="mt-10 aspect-[16/8] w-full rounded-md" />
          )}
        </Reveal>
      </section>

      <CaseBody work={work} />

      {/* prev / next */}
      <nav className="border-t border-line" aria-label="More work">
        {/* side by side at every width: previous on the left, next on the right */}
        <div className="mx-auto grid max-w-6xl grid-cols-2">
          {[
            { w: prev, label: "Previous", dir: "left" as const },
            { w: next, label: "Next", dir: "right" as const },
          ].map(({ w, label, dir }, i) => (
            <Link
              key={label}
              href={`/work/${w.slug}`}
              className={`group min-w-0 px-5 py-8 transition-colors hover:bg-paper-2 active:bg-paper-2 md:px-8 md:py-10 ${i === 1 ? "border-l border-line text-right" : ""}`}
            >
              <p className={`flex items-center gap-1.5 text-sm text-ink-3 ${i === 1 ? "flex-row-reverse justify-start" : ""}`}>
                <Arrow dir={dir} /> {label}
              </p>
              <p
                className={`mt-2 text-balance text-[clamp(1.25rem,5.5vw,1.875rem)] font-semibold leading-tight tracking-[-0.02em] text-ink transition-transform ${
                  i === 1 ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"
                }`}
              >
                {w.title}
              </p>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
