import React from 'react';
import { certifications, education } from '../data/portfolioData';
import { Award, GraduationCap, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function CertificationsEducation() {
  return (
    <section id="certifications" className="py-24 bg-slate-900/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Certifications (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                <Award className="w-3.5 h-3.5" />
                <span>Industry Credentials</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Certifications & Telemetry Specialization
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Demonstrated expert proficiency in enterprise telemetry, search processing language (SPL), and distributed log infrastructure.
              </p>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-navy-900/80 border border-white/10 hover:border-amber-500/40 transition shadow-lg flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{cert.title}</h3>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {cert.date}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-400 mt-0.5">
                      {cert.issuer} • {cert.badge}
                    </div>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Academic Foundation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Education
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Strong theoretical and applied foundation in computer science and software engineering.
              </p>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-navy-900/80 border border-white/10 shadow-lg flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {edu.degree}
                    </h3>
                    <div className="text-xs font-semibold text-brand-400 mt-0.5">
                      {edu.institution}
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-1">
                      {edu.location} • Class of {edu.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Cross-Cutting Advantage Callout */}
            <div className="p-5 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-xs text-slate-300">
              <strong className="text-brand-300 block font-bold text-sm mb-1">
                The Architect Advantage:
              </strong>
              Combining deep academic foundations with 15+ years of continuous hands-on enterprise delivery, modern Java 21 LTS architecture, and cutting-edge AI-assisted developer enablement.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
