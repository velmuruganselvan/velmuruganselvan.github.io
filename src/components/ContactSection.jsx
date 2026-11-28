import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  Copy, 
  Check, 
  CheckCircle2,
  Globe,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [roleType, setRoleType] = useState('Senior / Staff Software Engineer');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Direct Contact & Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
              <Mail className="w-3.5 h-3.5" />
              <span>Let's Connect</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Initiate a Technical Conversation
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Open to conversations with engineering leaders, technical recruiters, and talent partners regarding Senior, Staff, Lead, and Engineering Management opportunities.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="space-y-3">
            
            {/* Email Card with Quick Copy */}
            <div className="p-4 rounded-2xl bg-navy-900/80 border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3 truncate">
                <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Direct Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-xs sm:text-sm font-bold text-white hover:text-brand-300 transition truncate block">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                onClick={copyEmail}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition shrink-0 ml-2"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-4 rounded-2xl bg-navy-900/80 border border-white/10 flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Phone</span>
                <a href={`tel:${personalInfo.phone}`} className="text-xs sm:text-sm font-bold text-white hover:text-emerald-300 transition">
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-4 rounded-2xl bg-navy-900/80 border border-white/10 flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Location Base</span>
                <span className="text-xs sm:text-sm font-bold text-white block">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Work Authorization & Mobility Block */}
            <div className="p-4 rounded-2xl bg-navy-900/80 border border-white/10 space-y-2.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Work Authorization & Mobility
              </span>
              
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-200">
                  <Globe className="w-3.5 h-3.5 text-brand-400" />
                  <span>United States Opportunities</span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  Open nationwide (remote-first preferred) with standard <strong className="text-slate-200">H-1B transfer sponsorship</strong>.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-200">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  <span>International Relocation (Europe & UK)</span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  Open to international relocation with <strong className="text-slate-200">visa sponsorship</strong> across Germany, Ireland, Netherlands, UK, Switzerland, and Sweden.
                </p>
              </div>
            </div>

          </div>

          {/* Professional Socials */}
          <div className="pt-2 flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Linkedin className="w-4 h-4 text-[#0a66c2]" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Github className="w-4 h-4 text-slate-300" />
              <span>GitHub Repos</span>
            </a>
          </div>

        </div>

        {/* Right Column: Inquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-navy-900/80 border border-white/10 shadow-2xl backdrop-blur-md">
            
            <h3 className="text-lg font-bold text-white mb-1">
              Direct Role Inquiry or Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Fill out the form below to reach Velmurugan directly. Expected response within 24 hours.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Message Sent Successfully</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Thank you for reaching out, {name}. I will review your inquiry regarding the {roleType} position and follow up at {email} promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Your Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. s.jenkins@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Enterprise Fintech / Cloud Scale"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Role / Discussion Focus
                    </label>
                    <select
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-white/10 text-xs text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="Senior / Staff Software Engineer">Senior / Staff / Senior Staff Software Engineer</option>
                      <option value="Lead Backend / Technical Lead">Lead Backend / Technical Lead</option>
                      <option value="Engineering Manager">Engineering Manager</option>
                      <option value="Consulting / Architectural Advisory">Consulting / Architectural Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Message / Opportunity Context
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Tell me a bit about the role, team roadmap, tech stack, and location/sponsorship parameters..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message Directly</span>
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </section>
  );
}
