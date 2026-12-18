import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, BadgeCheck, Lock } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { Section, Card } from './ui';

// Brand-ish accent per issuer, used for the certificate preview panel.
const issuerStyles = {
  Oracle: { color: '#C74634', mark: 'ORACLE' },
  'Hugging Face': { color: '#FFB000', mark: 'HUGGING FACE' },
  Anthropic: { color: '#D97757', mark: 'ANTHROPIC' },
  NVIDIA: { color: '#76B900', mark: 'NVIDIA' },
  DataCamp: { color: '#05C46B', mark: 'DATACAMP' },
  IBM: { color: '#0F62FE', mark: 'IBM' },
  '365 Data Science': { color: '#2C5BD6', mark: '365 DATA SCIENCE' },
};

function CertificatePreview({ cert }) {
  const s = issuerStyles[cert.issuer] || { color: '#64748b', mark: cert.issuer.toUpperCase() };
  return (
    <div className="relative aspect-[3/2] overflow-hidden border-b border-line bg-surface-2/60 p-4">
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-lg border bg-white px-4 pb-3 pt-4 text-slate-900 shadow-sm"
        style={{ borderColor: `${s.color}55`, boxShadow: `inset 0 0 0 4px ${s.color}14` }}
      >
        <span className="absolute inset-x-0 top-0 h-1.5 rounded-t-lg" style={{ background: s.color }} />
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[0.18em]" style={{ color: s.color }}>
            {s.mark}
          </span>
          <BadgeCheck className="h-5 w-5" style={{ color: s.color }} aria-hidden="true" />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400">Certificate of completion</p>
          <p className="mt-1.5 line-clamp-2 font-serif text-[15px] font-semibold leading-snug">{cert.title}</p>
          <p className="mt-2 text-[10px] text-slate-500">awarded to</p>
          <p className="text-xs font-medium">Mahran Hadj Salah</p>
        </div>
        <div className="flex items-end justify-between text-[9px] text-slate-400">
          <span>{cert.date}</span>
          <span className="h-px w-16 bg-slate-300" />
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const issuers = useMemo(() => {
    const counts = {};
    certifications.forEach((c) => (counts[c.issuer] = (counts[c.issuer] || 0) + 1));
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? certifications : certifications.filter((c) => c.issuer === filter);

  const chip = (label, count) => (
    <button
      key={label}
      type="button"
      onClick={() => setFilter(label)}
      aria-pressed={filter === label}
      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
        filter === label
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-line bg-surface text-muted hover:border-line-strong hover:text-fg'
      }`}
    >
      {label} ({count})
    </button>
  );

  return (
    <Section
      id="certificates"
      eyebrow="Certificates"
      title="Licenses & certifications"
      intro="Verified credentials in agentic AI, LLM platforms and machine learning, from Oracle, NVIDIA, Hugging Face, Anthropic, IBM and more."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter certificates by issuer">
        {chip('All', certifications.length)}
        {issuers.map(([name, n]) => chip(name, n))}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => (
            <motion.div
              key={c.title}
              layout
              className="min-w-0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="flex h-full flex-col overflow-hidden">
                <CertificatePreview cert={c} />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug text-fg">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {c.issuer}
                    {c.note ? ` · ${c.note}` : ''} · {c.date}
                  </p>
                  {c.credentialId && (
                    <p className="mt-2 truncate font-mono text-xs text-subtle" title={c.credentialId}>
                      ID {c.credentialId}
                    </p>
                  )}
                  <div className="mt-auto pt-5">
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-2"
                      >
                        <ExternalLink className="h-4 w-4" /> View certificate
                      </a>
                    ) : (
                      <span className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-dashed border-line text-sm text-subtle">
                        <Lock className="h-4 w-4" /> Shown on LinkedIn
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
