import React from 'react';
import { GraduationCap, Award, Crown, Cpu, Rocket } from 'lucide-react';
import { education, leadership } from '../data/portfolioData';
import { Section, Reveal, Card } from './ui';

const leadershipIcons = { crown: Crown, cpu: Cpu, rocket: Rocket };

export default function EducationLeadership() {
  return (
    <Section id="education" eyebrow="Education & leadership" title="Foundations and community">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
        <div>
          <Reveal className="mb-4 flex items-center gap-2 text-sm font-semibold text-fg">
            <GraduationCap className="h-4 w-4 text-accent" /> Education
          </Reveal>
          <div className="space-y-3">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.05}>
                <Card className={`p-6 ${e.current ? 'border-accent/40' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-subtle">{e.period}</span>
                    {e.current && (
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">Current</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-semibold text-fg">{e.degree}</h3>
                  <p className="mt-0.5 text-sm text-muted">{e.school}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.courses.map((c) => (
                      <span key={c} className="rounded-md bg-surface-2 px-2 py-1 text-xs text-muted">
                        {c}
                      </span>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-4 flex items-center gap-2 text-sm font-semibold text-fg">
            <Award className="h-4 w-4 text-accent" /> Leadership & activities
          </Reveal>
          <Card className="divide-y divide-line">
            {leadership.map((l, i) => {
              const Icon = leadershipIcons[l.icon] || Award;
              return (
                <Reveal key={l.role} delay={i * 0.05} className="flex gap-4 p-6">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-fg">{l.role}</h3>
                    <p className="mt-0.5 text-sm text-accent">{l.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{l.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </Card>
        </div>
      </div>
    </Section>
  );
}
