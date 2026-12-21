import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Cloud,
  Database,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  SquareKanban,
  Trophy,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import {
  achievements,
  certifications,
  education,
  experience,
  highlights,
  languages,
  profile,
  projects,
  skills,
  type Project,
  type SkillGroup,
} from "@/content/profile";
import { cn } from "@/lib/utils";
import { Carousel } from "./carousel";
import { ProfilePhoto } from "./profile-photo";
import { Reveal } from "./reveal";
import { SpotlightCard } from "./spotlight-card";
import { GithubIcon, LinkedinIcon, Section, SectionHeading, Tag } from "./ui";

/* ───────────────────────────── Hero ───────────────────────────── */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="absolute left-1/2 top-[-12rem] h-[28rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Reveal onLoad>
            <p className="glass relative inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-ink/80">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              <MapPin className="size-3" /> {profile.location}
            </p>
          </Reveal>

          <Reveal onLoad delay={0.08}>
            <h1 className="mt-6 text-[2.5rem] font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
              {profile.name}
            </h1>
            <p className="text-gradient mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{profile.role}</p>
          </Reveal>

          <Reveal onLoad delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.tagline}</p>
          </Reveal>

          <Reveal onLoad delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition hover:opacity-85"
            >
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="glass relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5"
            >
              <Mail className="size-4" /> Get in touch
            </a>
            <SocialLinks className="ml-1" />
          </Reveal>
        </div>

        <Reveal onLoad delay={0.2} className="order-first pb-4 lg:order-last">
          <ProfilePhoto />
        </Reveal>
      </div>
    </section>
  );
}

function SocialLinks({ className }: { className?: string }) {
  const items = [
    { href: profile.socials.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ];
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="grid size-10 place-items-center rounded-full text-body transition hover:bg-ink/5 hover:text-ink"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

/* ───────────────────────────── About ───────────────────────────── */

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="Engineering AI that actually ships." />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed sm:text-lg">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        {highlights.length > 0 && (
          <div className="grid grid-cols-2 gap-3 self-start">
            {highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.06}>
                <SpotlightCard className="p-5">
                  <p className="text-gradient text-3xl font-semibold tracking-tight">{h.value}</p>
                  <p className="mt-1.5 text-sm leading-snug">{h.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

/* ───────────────────────────── Work ───────────────────────────── */

const featuredProjects = projects.filter((p) => p.featured);
const otherProjects = projects.filter((p) => !p.featured);

export function Work() {
  return (
    <Section id="work">
      <SectionHeading eyebrow="Selected work" title="Things I've built.">
        From production document-AI systems to deep-learning research.
      </SectionHeading>
      {/* Featured (current) work stays full width; everything else slides in one row. */}
      {featuredProjects.map((p) => (
        <Reveal key={p.title} className="mb-4">
          <ProjectCard project={p} />
        </Reveal>
      ))}
      {/* One Reveal around the whole row: a per-card scroll animation would bind to the
          horizontal scroller instead of the page and never play. */}
      <Reveal>
        <Carousel
          label="More projects"
          footer={
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-ink/80 hover:text-ink"
            >
              <GithubIcon className="size-4" /> More on GitHub
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          }
        >
          {otherProjects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </Carousel>
      </Reveal>
    </Section>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <SpotlightCard className={cn("p-6 sm:p-7", p.featured && "bg-gradient-to-br from-accent/[0.07] to-transparent")}>
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-xs text-accent">{p.context}</p>
          {p.featured && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-medium text-accent">
              <Sparkles className="size-3" /> Featured
            </span>
          )}
        </div>
        <h3 className={cn("mt-3 font-semibold tracking-tight text-ink", p.featured ? "text-2xl" : "text-xl")}>
          {p.title}
        </h3>
        <p className="mt-3 leading-relaxed">{p.summary}</p>

        <ul className={cn("mt-5 space-y-2 text-sm", p.featured && "sm:grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-2")}>
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2.5">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-accent-2" />
              {pt}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          {p.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
            >
              {l.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}

/* ───────────────────────────── Experience ───────────────────────────── */

export function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Where I've worked." />
      {/* Timeline: dates | line + dot | logo | details. The line sits in the
          gap after the 8rem date column; below sm the dates move above the role. */}
      <ol className="relative space-y-12 sm:before:absolute sm:before:inset-y-2 sm:before:left-[9.75rem] sm:before:w-px sm:before:bg-line">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <Reveal delay={i * 0.05} className="flex gap-4 sm:gap-6">
              <div className="hidden w-36 shrink-0 whitespace-nowrap pt-1 text-right font-mono text-xs leading-5 text-muted sm:block">
                <p>{job.period}</p>
                <p>{job.location}</p>
              </div>
              <span
                aria-hidden
                className={cn(
                  "absolute left-[9.75rem] top-2.5 hidden size-2.5 -translate-x-1/2 rounded-full ring-4 ring-canvas sm:block",
                  job.current ? "bg-emerald-400" : "bg-muted",
                )}
              />
              <OrgLogo name={job.company} logo={job.logo} className="size-12 sm:size-16" />
              <div className="min-w-0 flex-1">
                <p className="mb-2 font-mono text-xs text-muted sm:hidden">
                  {job.period} · {job.location}
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-ink">{job.role}</h3>
                <p className="mt-0.5 font-medium text-ink/80">
                  {job.company}
                  {job.current && (
                    <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-0.5 align-middle text-[11px] font-medium text-emerald-500">
                      Current
                    </span>
                  )}
                </p>
                <ul className="mt-4 max-w-3xl space-y-2 text-[15px] leading-relaxed">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ───────────────────────────── Skills ───────────────────────────── */

const skillIcons: Record<SkillGroup["icon"], typeof Brain> = {
  brain: Brain,
  server: Server,
  shield: ShieldCheck,
  database: Database,
  cloud: Cloud,
  kanban: SquareKanban,
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Toolkit" title="What I work with.">
        The stack behind the systems above — from model to production server.
      </SectionHeading>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = skillIcons[g.icon];
          return (
            <Reveal key={g.title} delay={(i % 3) * 0.06}>
              <SpotlightCard className="p-6">
                <span className="grid size-10 place-items-center rounded-xl border border-line bg-ink/[0.03] text-accent">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ───────────────────────────── Education ───────────────────────────── */

export function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Background" title="Education & recognition." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Reveal>
          <SpotlightCard className="p-6">
            <CardTitle icon={GraduationCap}>Education</CardTitle>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={e.degree} className="flex gap-4">
                  <OrgLogo name={e.school} logo={e.logo} className="size-12" />
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{e.degree}</p>
                    <p className="text-sm">{e.school}</p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {e.period} · {e.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard className="p-6">
            <CardTitle icon={Award}>Certifications</CardTitle>
            <ul className="mt-5 space-y-2.5 text-sm">
              {certifications.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent-2" />
                  {c}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal>
          <SpotlightCard className="p-6">
            <CardTitle icon={Trophy}>Achievements</CardTitle>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
              {achievements.map((a) => (
                <li key={a} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent-2" />
                  {a}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard className="p-6">
            <CardTitle icon={Languages}>Languages</CardTitle>
            <div className="mt-5 flex flex-wrap gap-2">
              {languages.map((l) => (
                <Tag key={l}>{l}</Tag>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}

// Square logo tile shared by Experience and Education. Logo files are
// pre-padded squares on white, so every tile crops them the same way.
function OrgLogo({ name, logo, className }: { name: string; logo?: StaticImageData; className?: string }) {
  return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-line", className)}>
      {logo ? (
        <Image src={logo} alt={`${name} logo`} sizes="64px" className="size-full object-cover" />
      ) : (
        <LogoFallback name={name} />
      )}
    </div>
  );
}

// Shown when an organisation has no logo file: initials of its first two
// capitalised words, skipping legal suffixes ("Pvt.", "Ltd", "LLP").
function LogoFallback({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w) && !/^(pvt|ltd|llp|inc)\.?$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span className="grid size-full place-items-center font-mono text-sm font-semibold text-neutral-500">{initials}</span>
  );
}

function CardTitle({ icon: Icon, children }: { icon: typeof Brain; children: string }) {
  return (
    <h3 className="flex items-center gap-2.5 font-semibold text-ink">
      <Icon className="size-4 text-accent" /> {children}
    </h3>
  );
}

/* ───────────────────────────── Contact & footer ───────────────────────────── */

export function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
          <div aria-hidden className="absolute left-1/2 top-0 h-48 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]" />
          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="relative mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Let&apos;s build something intelligent together.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md">
            Open to AI/ML engineering roles, collaborations and interesting problems. My inbox is always open.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition hover:opacity-85"
            >
              <Mail className="size-4" /> {profile.email}
            </a>
            <SocialLinks />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

// Cached at build time — every deploy refreshes it.
async function BuildYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © <BuildYear /> {profile.name}
        </p>
        <p>Built with Next.js, Tailwind CSS & Motion · Hosted on Vercel</p>
      </div>
    </footer>
  );
}
