import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import { 
  Server, 
  Cloud, 
  GitBranch,
  Database,
  CheckCircle,
  Code2,
  ShieldCheck, 
  Activity, 
  Cpu
} from 'lucide-react';

export default function SkillMatrix() {
  const [activeTab, setActiveTab] = useState(0);

  const icons = [
    <Server className="w-4 h-4" />,
    <Cloud className="w-4 h-4" />,
    <GitBranch className="w-4 h-4" />,
    <Database className="w-4 h-4" />,
    <CheckCircle className="w-4 h-4" />,
    <Code2 className="w-4 h-4" />,
    <ShieldCheck className="w-4 h-4" />,
    <Activity className="w-4 h-4" />
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>16+ Years Hands-On Depth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive Technical Skill Matrix
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Enterprise backend architecture, automated policy governance, container orchestration, and platform telemetry categorized by operational domain.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skillCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === idx
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25 border border-brand-400'
                  : 'bg-navy-900/80 text-slate-400 hover:text-white hover:bg-white/5 border border-white/5'
              }`}
            >
              {icons[idx % icons.length]}
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Active Category Display */}
        <div className="max-w-5xl mx-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-navy-900/80 border border-white/10 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400">
                  {icons[activeTab % icons.length]}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {skillCategories[activeTab].category}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {skillCategories[activeTab].skills.length} Enterprise Skills
                  </span>
                </div>
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {skillCategories[activeTab].skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-500/30 transition group"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-2 h-2 rounded-full bg-brand-400 group-hover:scale-125 transition-transform" />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-slate-200 group-hover:text-white transition">
                        {skill.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                      {skill.years}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-brand-500/20 text-brand-300 border border-brand-500/30">
                      {skill.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
