import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — edit these to personalise the portfolio
// ─────────────────────────────────────────────────────────────────────────────

const PROFILE = {
  name: 'Samuel Timothy',
  role: 'Software Developer & Accounts Manager',
  location: 'Mauritius, MRU',
  available: 'Available for select engagements — Q3 2026',
  intro:
    'I build deliberate software at the intersection of systems and interface — the kind that earns trust by behaving the same way on the thousandth use as the first.',
  bio: [
    'Three years of writing code in earnest, mostly across distributed backends and the human layer that sits on top of them. I care about latency you can feel, prose-like APIs, and interfaces that respect the reader.',
    'Previously at a fintech you have heard of and a research lab you have not. Currently independent, working with a small handful of teams a year on the parts they cannot afford to get wrong.',
  ],
};

const PROJECTS = [
  {
    n: '01',
    year: '2025',
    title: 'Halcyon',
    kind: 'Distributed event store',
    summary:
      'A write-optimised log designed for analytics workloads at the scale of a small country. Replaced a Kafka + ClickHouse pipeline at a payments company; cut infrastructure cost by 64%.',
    stack: ['Rust', 'Raft', 'Arrow', 'gRPC'],
  },
  {
    n: '02',
    year: '2024',
    title: 'Margins',
    kind: 'Annotation runtime for the web',
    summary:
      'A small library that lets readers leave traces on any page without mutating the DOM. Now embedded in three reading apps you might use on the train.',
    stack: ['TypeScript', 'CRDTs', 'WebAssembly'],
  },
  {
    n: '03',
    year: '2024',
    title: 'Northwind Atlas',
    kind: 'Internal tools, climate research',
    summary:
      'A workbench for atmospheric scientists to compose, branch, and replay simulations. Replaced a constellation of spreadsheets and shell scripts with something they describe, kindly, as "calm".',
    stack: ['Python', 'React', 'DuckDB', 'Modal'],
  },
  {
    n: '04',
    year: '2023',
    title: 'Lantern',
    kind: 'Open-source observability',
    summary:
      'A tracing library for people who think OpenTelemetry asks too many questions. 4.2k stars, used in production at companies whose names I cannot say in print.',
    stack: ['Go', 'OTLP', 'Prometheus'],
  },
];

const SKILLS = [
  {
    heading: 'Languages',
    items: ['TypeScript', 'Rust', 'Go', 'Python', 'SQL'],
  },
  {
    heading: 'Systems',
    items: ['Distributed databases', 'Event sourcing', 'gRPC & protobuf', 'Postgres at scale', 'Kafka, Redis'],
  },
  {
    heading: 'Interface',
    items: ['React, Solid', 'Design systems', 'Animation & motion', 'Accessibility', 'WebGL when warranted'],
  },
  {
    heading: 'Practice',
    items: ['Architecture review', 'Technical writing', 'Mentorship', 'Incident leadership', 'Hiring'],
  },
];

const EXPERIENCE = [
  {
    period: '2025 — Present',
    role: 'Sofware Developer & Accounts Manager',
    org: 'Virmatics Ltd',
    notes:
      'Long engagements with a small number of teams. Currently splitting time between a climate research lab and an early-stage developer-tools company.',
  },
  {
    period: '2022 — 2023',
    role: 'IT Officer',
    org: 'SOS Children\'s Villages Nigeria',
    notes:
      'Led the migration off a monolith without anyone noticing. Built the platform team from two engineers to nine. Wrote the post-mortem culture document that is now framed in the office.',
  },
];

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

// ─────────────────────────────────────────────────────────────────────────────
// HOOKS
// ─────────────────────────────────────────────────────────────────────────────

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function useClock() {
  const [time, setTime] = useState(() => formatTime(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function formatTime(d: Date) {
  return d.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Indian/Mauritius',
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav className="flex items-center justify-between px-6 md:px-10 py-5 text-ivory">
        <a href="#top" className="font-serif text-lg tracking-tight italic">
          Voss<span className="text-ochre">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-mono">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-ochre transition-colors duration-300">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-[11px] uppercase tracking-[0.2em] font-mono border-b border-current pb-0.5 hover:text-ochre hover:border-ochre transition-colors"
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const time = useClock();
  return (
    <section id="top" className="relative min-h-screen flex flex-col px-6 md:px-10 pt-24 pb-10 grain">
      {/* top meta strip */}
      <div className="flex justify-between items-start text-[11px] font-mono uppercase tracking-[0.2em] text-ash relative z-10">
        <div className="space-y-1">
          <div>{PROFILE.location}</div>
          <div className="text-clay">{time} · MUT</div>
        </div>
        <div className="text-right space-y-1 max-w-[14rem]">
          <div>Portfolio · MMXXVI</div>
          <div className="text-clay">Vol. VIII / No. 03</div>
        </div>
      </div>

      {/* headline */}
      <div className="flex-1 flex flex-col justify-center relative z-10 -mt-6">
        <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-ochre mb-8 reveal in-view">
          ※ &nbsp; A Portfolio in Five Movements
        </div>
        <h1 className="font-serif text-display text-balance">
          <span className="block reveal in-view" style={{ animationDelay: '0.05s' }}>
            Software,
          </span>
          <span className="block italic wonk text-ochre pl-[8vw] reveal in-view" style={{ animationDelay: '0.15s' }}>
            written
          </span>
          <span className="block reveal in-view" style={{ animationDelay: '0.25s' }}>
            with care.
          </span>
        </h1>

        <div className="grid grid-cols-12 gap-6 mt-16 md:mt-24">
          <div className="col-span-12 md:col-span-5 md:col-start-7 text-base md:text-lg leading-relaxed text-ash text-balance">
            <p className="font-serif text-xl md:text-2xl leading-snug text-ink mb-4">
              <span className="text-ochre font-mono text-xs align-top mr-3">¶</span>
              {PROFILE.intro}
            </p>
          </div>
        </div>
      </div>

      {/* footer strip */}
      <div className="flex justify-between items-end text-[11px] font-mono uppercase tracking-[0.2em] text-ash relative z-10 pt-8">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-ochre animate-pulse" />
          <span>{PROFILE.available}</span>
        </div>
        <a href="#work" className="hidden md:flex items-center gap-2 hover:text-ochre transition-colors">
          Scroll to begin <span className="text-base">↓</span>
        </a>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Distributed Systems', '✦', 'Interface Engineering', '✦', 'Open Source', '✦', 'Technical Writing', '✦'];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-ink/15 bg-cream py-6">
      <div className="flex whitespace-nowrap animate-marquee">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-serif text-3xl md:text-5xl italic px-8 text-ink"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal flex items-baseline gap-6 mb-12 md:mb-20">
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ochre">{n}</span>
      <div className="hairline flex-1" />
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ash">{label}</span>
    </div>
  );
}

function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-40">
      <SectionLabel n="II." label="A short biography" />
      <div ref={ref} className="reveal grid grid-cols-12 gap-6">
        <h2 className="col-span-12 md:col-span-7 font-serif text-headline text-balance">
          Engineering, when it is going well, feels less like construction and more like{' '}
          <span className="italic text-ochre wonk">listening</span>.
        </h2>
        <div className="col-span-12 md:col-span-5 md:col-start-8 space-y-5 text-ash text-base leading-relaxed mt-6 md:mt-2">
          {PROFILE.bio.map((p, i) => (
            <p key={i}>
              {i === 0 && <span className="font-serif text-5xl float-left leading-none mt-1 mr-2 text-ochre">{p[0]}</span>}
              {i === 0 ? p.slice(1) : p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      className="reveal group hairline py-8 md:py-12 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transitionDelay: `${index * 0.05}s` }}
    >
      <div className="grid grid-cols-12 gap-4 items-baseline">
        <div className="col-span-2 md:col-span-1 font-mono text-xs text-clay tracking-wider">{project.n}</div>
        <div className="col-span-10 md:col-span-5">
          <h3
            className={`font-serif text-3xl md:text-5xl transition-all duration-500 ${
              hovered ? 'italic text-ochre wonk translate-x-3' : 'text-ink'
            }`}
          >
            {project.title}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash mt-2">{project.kind}</p>
        </div>
        <div className="col-span-12 md:col-span-4 text-ash text-sm leading-relaxed mt-2 md:mt-0">
          {project.summary}
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3 font-mono text-[10px] uppercase tracking-wider text-clay">
            {project.stack.map((s) => (
              <span key={s}>· {s}</span>
            ))}
          </div>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end items-center gap-3 mt-4 md:mt-0">
          <span className="font-mono text-xs text-ash">{project.year}</span>
          <span
            className={`inline-flex w-9 h-9 rounded-full border border-ink/30 items-center justify-center transition-all duration-500 ${
              hovered ? 'bg-ink text-ivory border-ink rotate-45' : 'text-ink'
            }`}
          >
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-40">
      <SectionLabel n="I." label="Selected work, 2023 — 2025" />
      <div>
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.n} project={p} index={i} />
        ))}
        <div className="hairline" />
      </div>
      <div className="mt-12 text-right">
        <a
          href="#"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash hover:text-ochre transition-colors border-b border-current pb-0.5"
        >
          Archive of older work <ArrowUpRight size={12} />
        </a>
      </div>
    </section>
  );
}

function Skills() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="skills" className="px-6 md:px-10 py-24 md:py-40 bg-cream grain relative">
      <div className="relative z-10">
        <SectionLabel n="III." label="An incomplete inventory" />
        <div ref={ref} className="reveal grid grid-cols-12 gap-6">
          <h2 className="col-span-12 md:col-span-5 font-serif text-headline text-balance mb-10 md:mb-0">
            The toolkit, <span className="italic text-ochre wonk">honestly</span> assembled.
          </h2>
          <div className="col-span-12 md:col-span-7 grid grid-cols-2 gap-x-6 gap-y-12">
            {SKILLS.map((group) => (
              <div key={group.heading}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ochre mb-4 border-b border-ink/20 pb-3">
                  {group.heading}
                </h3>
                <ul className="space-y-2 text-ink font-serif text-lg leading-snug">
                  {group.items.map((it) => (
                    <li key={it} className="flex items-baseline gap-2">
                      <span className="text-clay text-xs font-mono">·</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceRow({ e, i }: { e: typeof EXPERIENCE[number]; i: number }) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="reveal hairline py-8 grid grid-cols-12 gap-4 items-baseline"
      style={{ transitionDelay: `${i * 0.06}s` }}
    >
      <div className="col-span-12 md:col-span-3 font-mono text-xs uppercase tracking-wider text-clay">
        {e.period}
      </div>
      <div className="col-span-12 md:col-span-4">
        <div className="font-serif text-2xl text-ink">{e.role}</div>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ochre mt-1">{e.org}</div>
      </div>
      <p className="col-span-12 md:col-span-5 text-sm text-ash leading-relaxed">{e.notes}</p>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-6 md:px-10 py-24 md:py-40">
      <SectionLabel n="IV." label="Career, in summary" />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3 mb-8 md:mb-0">
          <p className="font-serif italic text-2xl text-ash leading-snug max-w-[14rem]">
            Roughly chronological. Mostly accurate.
          </p>
        </div>
        <ol className="col-span-12 md:col-span-9 space-y-0">
          {EXPERIENCE.map((e, i) => (
            <ExperienceRow key={e.period} e={e} i={i} />
          ))}
          <div className="hairline" />
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="bg-ink text-ivory px-6 md:px-10 py-24 md:py-40 grain relative">
      <div className="relative z-10">
        <div className="flex items-baseline gap-6 mb-12 md:mb-20">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ochre">V.</span>
          <div className="border-t border-ivory/20 flex-1" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/60">A standing invitation</span>
        </div>

        <div ref={ref} className="reveal">
          <h2 className="font-serif text-display text-balance max-w-5xl">
            If your problem is{' '}
            <span className="italic text-ochre wonk">interesting</span>, I would like to{' '}
            <span className="italic">hear about it</span>.
          </h2>

          <div className="grid grid-cols-12 gap-6 mt-16 md:mt-24">
            <div className="col-span-12 md:col-span-5">
              <p className="text-ivory/70 leading-relaxed mb-8">
                I take on a small number of engagements each year. The best way to start is a short note describing
                what you are working on, what is in your way, and what success would look like.
              </p>
              <a
                href="mailto:samuelwengtimothy@gmail.com"
                className="group inline-flex items-baseline gap-3 font-serif text-3xl md:text-4xl border-b border-ivory/30 pb-2 hover:border-ochre transition-colors"
              >
                <Mail size={24} strokeWidth={1.5} className="self-center" />
                <span className="group-hover:text-ochre transition-colors">samuelwengtimothy@gmail.com</span>
              </a>
            </div>

            <div className="col-span-12 md:col-span-4 md:col-start-9 mt-8 md:mt-0">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/40 mb-6">Elsewhere</h3>
              <ul className="space-y-4">
                {[
                  { Icon: Github, label: 'github.com/Samjrtm', href: 'https://github.com/Samjrtm' },
                  { Icon: Linkedin, label: 'linkedin.com/in/samuel-weng-timothy/', href: 'https://www.linkedin.com/in/samuel-weng-timothy/' },
                  { Icon: Twitter, label: '@Samjrtm1', href: '#' },
                ].map(({ Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group flex items-center gap-4 text-ivory/80 hover:text-ochre transition-colors"
                    >
                      <Icon size={16} strokeWidth={1.5} />
                      <span className="font-serif text-lg border-b border-transparent group-hover:border-ochre pb-0.5 transition-colors">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-32 pt-8 border-t border-ivory/15 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-[11px] font-mono uppercase tracking-[0.2em] text-ivory/50">
            <div>© MMXXVI {PROFILE.name}. Set in Fraunces & Geist.</div>
            <div className="text-right">
              <div>Last updated · April 2026</div>
              <div className="text-ivory/30 mt-1">Built deliberately · Hosted modestly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <main className="bg-ivory text-ink overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
