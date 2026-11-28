import React from 'react';
import { metrics } from '../data/portfolioData';
import { Award, Briefcase, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function StatsBar() {
  const icons = [
    <Briefcase className="w-5 h-5 text-brand-400" />,
    <ShieldCheck className="w-5 h-5 text-sky-400" />,
    <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    <Award className="w-5 h-5 text-amber-400" />
  ];

  return (
    <div className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 sm:p-6 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50">
        {metrics.map((metric, idx) => (
          <div 
            key={idx} 
            className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between hover:border-brand-500/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                {metric.value}
              </span>
              <div className="p-2 rounded-xl bg-white/5">
                {icons[idx % icons.length]}
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-200">
                {metric.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                {metric.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
