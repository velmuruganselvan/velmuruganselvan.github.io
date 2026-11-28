import React, { useState } from 'react';
import { caseStudies } from '../data/portfolioData';
import { 
  Layers, 
  CheckCircle2, 
  ExternalLink, 
  Cpu, 
  Terminal, 
  ShieldCheck, 
  Activity,
  Server,
  Zap
} from 'lucide-react';

export default function ArchitectureCaseStudies() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Distributed Systems & Governance', 'High-Volume Retail APIs', 'Cloud Data Engineering', 'Technical Leadership & Automation'];

  const filteredStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(c => c.category === activeFilter);

  return (
    <section id="architecture" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3">
          <Layers className="w-3.5 h-3.5" />
          <span>Proven Architecture In Production</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Enterprise Systems & Technical Case Studies
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
          Deep architectural dives into scalable platforms, automated API governance, event-driven streaming, and zero-downtime microservices delivered across Fortune 50 organizations.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeFilter === cat
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {filteredStudies.map((study) => (
          <div
            key={study.id}
            className="group relative bg-navy-900/60 rounded-3xl border border-white/10 hover:border-brand-500/40 p-6 sm:p-8 flex flex-col h-full transition-all duration-300 shadow-xl shadow-black/30 hover:-translate-y-1"
          >
            <div className="flex-1 flex flex-col">
              {/* Header: Company & Category Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-white/5">
                <div>
                  <span className="text-xs font-bold text-brand-400 block font-mono">
                    {study.company}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {study.role} • {study.period}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/5 border border-white/10 text-slate-300">
                  {study.category}
                </span>
              </div>

              {/* Title & Overview */}
              <h3 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors mb-3">
                {study.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                {study.overview}
              </p>

              {/* Challenge & Solution Box */}
              <div className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/5 text-xs mb-5">
                <div>
                  <strong className="text-slate-200 block text-[11px] uppercase font-mono font-bold tracking-wider text-amber-400">
                    The Challenge:
                  </strong>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <strong className="text-slate-200 block text-[11px] uppercase font-mono font-bold tracking-wider text-sky-400">
                    Architectural Solution:
                  </strong>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Key Impact & Results */}
              <div className="mb-6 flex-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-2.5">
                  Production Impact & Metrics:
                </span>
                <ul className="space-y-2">
                  {study.impact.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Tags Footer */}
            <div className="mt-auto pt-4 border-t border-white/5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                Technologies & Architecture:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {study.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-brand-500/10 text-brand-300 border border-brand-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
