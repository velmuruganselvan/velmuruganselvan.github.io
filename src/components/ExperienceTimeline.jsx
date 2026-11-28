import React from 'react';
import { experience } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Professional Trajectory</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Career Experience & Enterprise Impact
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
          15+ years of sustained delivery scaling distributed systems and leading engineering initiatives across banking, retail, and automotive domains.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-3.5 sm:before:left-8 before:w-0.5 before:bg-white/10">
        
        {experience.map((item, idx) => (
          <div key={idx} className="relative flex items-start pl-9 sm:pl-20 group">
            
            {/* Timeline Dot Indicator */}
            <div className="absolute left-1 sm:left-6 -translate-x-1/2 w-5 h-5 rounded-full bg-navy-950 border-2 border-brand-500 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-md shadow-brand-500/30">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
            </div>

            {/* Experience Card */}
            <div className="w-full bg-navy-900/60 rounded-3xl border border-white/10 hover:border-brand-500/40 p-6 sm:p-7 shadow-xl shadow-black/30 transition-all duration-300">
              
              {/* Role Title & Company Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-white/5">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
                    {item.role}
                  </h3>
                  <div className="text-sm font-semibold text-brand-400">
                    {item.company}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {item.period}
                  </span>
                  <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-2.5 mb-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.highlights.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                {item.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 text-slate-300 border border-white/10"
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
