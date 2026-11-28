import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  FileText, 
  MapPin, 
  Briefcase, 
  Globe, 
  Terminal, 
  Sparkles,
  Layers,
  Cpu,
  CheckCircle2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const stackBadges = [
    "Java 21 (LTS)",
    "Spring Boot 3",
    "Microservices",
    "Apache Kafka",
    "AWS MSK",
    "Kubernetes & Docker",
    "OPA & Spectral",
    "Splunk Certified Admin",
    "Dynatrace & Prometheus",
    "AI Developer Workflows"
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-navy-950 via-slate-950 to-navy-900 border-b border-white/5">
      
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          {/* Availability & Location Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 backdrop-blur-md shadow-sm">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-450 animate-ping"></span>
              Available for Strategic Hire
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {personalInfo.location}
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-sky-400 font-medium hidden sm:inline">
              US & European Tracks
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
            Enterprise Distributed Systems Architect &{' '}
            <span className="bg-gradient-to-r from-sky-400 via-brand-400 to-indigo-300 bg-clip-text text-transparent">
              Backend Lead
            </span>
          </h1>

          {/* Subtitle / Positioning Statement */}
          <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal">
            16+ years architecting mission-critical, high-throughput microservices, event-driven streaming architectures (<strong className="text-white font-semibold">Kafka / AWS MSK</strong>), and automated enterprise API governance (<strong className="text-white font-semibold">OPA / Spectral</strong>) across <strong className="text-white font-semibold">JPMorgan Chase</strong>, <strong className="text-white font-semibold">Capital One</strong>, <strong className="text-white font-semibold">The Home Depot</strong>, and <strong className="text-white font-semibold">Ford Motors</strong>.
          </p>

          {/* Geographic Mobility Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto pt-2 text-left text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/40 transition">
              <div className="flex items-center gap-2 font-bold text-slate-100 mb-1">
                <Globe className="w-4 h-4 text-brand-400 shrink-0" />
                <span>USA Track (Nationwide)</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Remote-first preferred. Open nationwide for Senior / Staff / Lead / EM roles with <strong className="text-slate-200">H-1B transfer sponsorship</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/40 transition">
              <div className="flex items-center gap-2 font-bold text-slate-100 mb-1">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Europe & UK Relocation Track</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Open to relocation across Germany, Ireland, Netherlands, UK, Sweden, Switzerland with <strong className="text-slate-200">visa sponsorship</strong>.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a
              href="#architecture"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition active:scale-95"
            >
              <span>Explore Enterprise Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm flex items-center justify-center gap-2 transition active:scale-95"
            >
              <FileText className="w-4 h-4 text-brand-400" />
              <span>Interactive Resume</span>
            </button>

            <a
              href="#contact"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/5 text-slate-300 hover:text-white font-bold text-sm transition text-center"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Stack Ticker Pills */}
          <div className="pt-8">
            <span className="text-[11px] uppercase tracking-wider text-slate-500 font-mono font-semibold block mb-3">
              Core Architecture & Platform Competencies
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {stackBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-mono font-medium hover:border-brand-500/50 hover:text-white transition"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
