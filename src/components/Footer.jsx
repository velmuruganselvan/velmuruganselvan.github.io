import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-navy-950 py-12 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-400 p-0.5">
              <div className="w-full h-full bg-navy-950 rounded-[10px] flex items-center justify-center font-mono font-extrabold text-xs text-sky-400">
                VS
              </div>
            </div>
            <div>
              <span className="font-extrabold text-white text-sm block">
                {personalInfo.name}
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                Senior Systems Architect & Backend Lead
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-xs font-medium text-slate-400">
            <a href="#architecture" className="hover:text-white transition">Architecture</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#experience" className="hover:text-white transition">Experience</a>
            <a href="#certifications" className="hover:text-white transition">Certifications</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition flex items-center gap-1.5"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-[11px] font-mono">Top</span>
          </button>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span>Portfolio ready for</span>
            <code className="text-brand-400 bg-brand-500/10 px-1.5 py-0.5 rounded font-mono">
              https://velmuruganselvan.github.io
            </code>
          </div>
        </div>

      </div>
    </footer>
  );
}
