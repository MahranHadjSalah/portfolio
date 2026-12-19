import React from 'react';
import { GraduationCap, Award, Crown, Cpu, Rocket, CheckCircle2, MapPin, BookOpen } from 'lucide-react';
import { education, leadership } from '../data/portfolioData';
import { Section, Reveal } from './ui';

const leadershipIcons = { crown: Crown, cpu: Cpu, rocket: Rocket };

function degreeProgress(start, end) {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const p = (Date.now() - s) / (e - s);
  return Math.round(Math.min(1, Math.max(0, p)) * 100);
}

function CurrentDegree({ e }) {
  const progress = e.start && e.end ? degreeProgress(e.start, e.end) : null;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-surface p-7 shadow-[0_20px_60px_-30px_rgb(var(--accent)/0.6)] sm:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent/60 to-transparent" />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-fg shadow-lg shadow-accent/30">
          <GraduationCap className="h-7 w-7" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          In progress · {e.expected}
        </span>
      </div>

      <h3 className="relative mt-6 text-2xl font-semibold leading-tight text-fg sm:text-[28px]">{e.degree}</h3>
      <p className="relative mt-2 flex items-center gap-1.5 text-sm text-muted">
        <MapPin className="h-4 w-4 shrink-0" /> {e.schoolFull} ({e.school})
      </p>

      {progress !== null && (
        <div className="relative mt-6">
          <div className="mb-2 flex justify-between font-mono text-xs text-subtle">
            <span>{e.period.split('–')[0].trim()}</span>
            <span className="text-accent">{progress}% complete</span>
            <span>{e.end.slice(0, 4)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-gradient-to-r from-accent/70 to-accent" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <p className="relative mt-7 mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-subtle">
        <BookOpen className="h-3.5 w-3.5" /> Key courses
      </p>
      <div className="relative flex flex-wrap gap-2">
        {e.courses.map((c) => (
          <span key={c} className="rounded-full border border-line bg-surface-2/70 px-3 py-1 text-[13px] text-fg">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function PastDegree({ e }) {
  return (
    <div className="relative rounded-2xl border border-line bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 text-muted">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-fg">{e.degree}</h3>
            <p className="text-sm text-muted">{e.school}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
          <CheckCircle2 className="h-3.5 w-3.5" /> {e.status} · {e.period}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {e.courses.map((c) => (
          <span key={c} className="rounded-md bg-surface-2/70 px-2 py-1 text-xs text-muted">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function EducationLeadership() {
  const current = education.filter((e) => e.current);
  const past = education.filter((e) => !e.current);

  return (
    <Section
      id="education"
      eyebrow="Education & leadership"
      title="Foundations and community"
      intro="An engineering degree in software engineering at ISIMS Sfax, alongside leading the Intelligent Systems Club and building as a recognised student entrepreneur."
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <Reveal className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-fg">
            <GraduationCap className="h-4 w-4 text-accent" /> Education
          </Reveal>
          <div className="relative space-y-4 border-l border-dashed border-line pl-6 sm:pl-8">
            {[...current, ...past].map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.06} className="relative">
                <span
                  className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-[39px] ${
                    e.current ? 'bg-accent ring-4 ring-accent/20' : 'bg-line-strong'
                  }`}
                />
                {e.current ? <CurrentDegree e={e} /> : <PastDegree e={e} />}
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-fg">
            <Award className="h-4 w-4 text-accent" /> Leadership & activities
          </Reveal>
          <div className="space-y-4">
            {leadership.map((l, i) => {
              const Icon = leadershipIcons[l.icon] || Award;
              return (
                <Reveal key={l.role} delay={i * 0.06}>
                  <div className="group relative flex gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.6)]">
                    <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-accent/20 opacity-60 transition-opacity group-hover:opacity-100" />
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-fg">{l.role}</h3>
                        {l.tag && (
                          <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                            {l.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-accent">{l.org}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{l.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
