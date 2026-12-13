import { moreProjects, projects, type Project } from "../data/portfolio";
import Reveal, { SectionHeading, trackPointer } from "./Reveal";

const accentVar = { a: "var(--accent)", b: "var(--accent-2)", c: "var(--accent-3)" } as const;

function Links({ p }: { p: Project }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors";
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={p.repo}
        target="_blank"
        rel="noreferrer"
        className={`${base} bg-snow text-ink hover:opacity-85`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.3 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
        </svg>
        GitHub
      </a>
      {p.demo && (
        <a
          href={p.demo}
          target="_blank"
          rel="noreferrer"
          className={`${base} border border-line hover:border-accent hover:text-accent`}
        >
          Live demo ↗
        </a>
      )}
    </div>
  );
}

/** Simple line art for the top of each project card. */
function Art({ id, color }: { id: string; color: string }) {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden>
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {id === "orchestra" && (
          <>
            <path d="M80 100H140M140 100 200 55H250M140 100 200 145H250M250 55 300 100M250 145 300 100" opacity=".5" />
            {[[80, 100], [140, 100], [225, 55], [225, 145]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="14" fill="var(--panel)" />
            ))}
            <rect x="296" y="66" width="52" height="68" rx="6" fill="var(--panel)" />
            <path d="M308 86h28M308 100h28M308 114h18" />
          </>
        )}
        {id === "drone" && (
          <>
            <path d="M200 58v22M176 58h48M150 46h52M198 46h52" />
            <path d="M188 80 130 170M212 80l58 90" strokeDasharray="4 8" opacity=".6" />
            <rect x="168" y="128" width="64" height="40" rx="6" />
            <rect x="182" y="140" width="36" height="16" rx="6" fill={color} opacity=".35" />
          </>
        )}
        {id === "adversarial" && (
          <>
            <path d="M200 40 262 62v40c0 34-28 54-62 66-34-12-62-32-62-66V62z" />
            <path d="m175 103 18 18 34-36" />
            <path d="M80 70h24M92 58v24M300 130h24M312 118v24M96 148h12M296 56h12" opacity=".6" />
          </>
        )}
      </g>
    </svg>
  );
}

function Card({ p, n }: { p: Project; n: number }) {
  const color = accentVar[p.accent];
  return (
    <article
      onMouseMove={trackPointer}
      style={{ ["--c" as string]: color }}
      className={`spot card classy group flex h-full flex-col overflow-hidden rounded-3xl ${p.featured ? "md:flex-row" : ""}`}
    >
      <div
        className={`relative h-44 shrink-0 overflow-hidden ${p.featured ? "md:h-auto md:w-[45%]" : ""}`}
        style={{ background: `radial-gradient(120% 120% at 20% 0%, color-mix(in srgb, ${color} 24%, transparent), transparent 70%)` }}
      >
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
          <Art id={p.id} color={color} />
        </div>
        <span className="display absolute left-6 top-5 text-sm text-mist">0{n}</span>
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="text-xs font-medium uppercase tracking-[0.18em]" style={{ color }}>
          {p.kicker}
        </p>
        <h3 className={`display mt-3 ${p.featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-snow/90">{p.summary}</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mist">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mist">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-7">
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading eyebrow="Work" title="Things I've built" />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08} className={p.featured ? "md:col-span-2" : ""}>
            <Card p={p} n={i + 1} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mb-6 mt-24">
        <h3 className="display text-2xl sm:text-3xl">More things I made</h3>
        <p className="mt-2 text-mist">Smaller projects: book tips, fraud checks, price guesses and more.</p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((m, i) => (
          <Reveal key={m.repo} delay={(i % 3) * 0.07}>
            <a
              href={m.repo}
              target="_blank"
              rel="noreferrer"
              onMouseMove={trackPointer}
              className="spot card classy group flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{m.kicker}</p>
              <h4 className="display mt-2 text-xl">{m.title}</h4>
              <p className="mt-3 flex-1 leading-relaxed text-mist">{m.summary}</p>
              <p className="mt-5 font-mono text-xs text-mist">{m.tech.join("  ·  ")}</p>
              <span className="mt-5 text-sm font-medium transition-colors group-hover:text-accent">
                View on GitHub <span className="inline-block transition-transform group-hover:translate-x-1">↗</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
