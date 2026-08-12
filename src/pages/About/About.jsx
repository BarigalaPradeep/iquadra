import React from 'react';
import { Target, Compass, Award, Globe, Shield, Users, Sparkles, CheckCircle2 } from 'lucide-react';

const timeline = [
  { year: "2011", title: "Founded in Silicon Valley", description: "Established as an enterprise IT consulting firm specializing in cloud architecture and database optimization." },
  { year: "2016", title: "Global Managed Services Expansion", description: "Expanded 24/7 NOC operations to Europe and Asia-Pacific, serving Fortune 500 financial institutions." },
  { year: "2021", title: "Enterprise AI & RAG Launch", description: "Initiated proprietary R&D into specialized AI copilot engines and automated zero-trust security platforms." },
  { year: "2026", title: "Iqua AI & Helix Cloud Ecosystem", description: "Surpassed 50M autonomous queries processed for global retail, healthcare, and enterprise partners." }
];

const values = [
  { icon: Shield, title: "Uncompromising Security", desc: "Zero-Trust default architecture for every line of code and cloud deployment." },
  { icon: Sparkles, title: "Relentless AI Innovation", desc: "Pushing boundaries of multi-modal generative intelligence and autonomous systems." },
  { icon: Target, title: "Client ROI Focus", desc: "Measurable performance outcomes, faster delivery cycles, and clear financial ROI." },
  { icon: Users, title: "Engineering Culture", desc: "World-class talent driven by transparency, integrity, and technical mastery." }
];

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* About Hero Section */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            About iQuadra Technologies
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Pioneering the Next Era of <span className="gradient-text">Enterprise Intelligence</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed">
            For over 15 years, iQuadra has empowered world-leading enterprises to modernize legacy software, adopt resilient cloud architecture, and deploy context-aware autonomous AI systems.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-4">
            <div className="p-3 bg-cyan-950 rounded-xl text-cyan-400 w-fit border border-cyan-500/30">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To engineer secure, intelligent, and scalable technological infrastructure that enables organizations to achieve unprecedented operational speed, decision clarity, and market resilience.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-4">
            <div className="p-3 bg-purple-950 rounded-xl text-purple-400 w-fit border border-purple-500/30">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">Our Vision</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To be the most trusted global catalyst for AI-driven digital transformation—setting gold standards in AI safety, Zero-Trust security, and cloud native innovation.
            </p>
          </div>
        </div>

        {/* Growth Timeline */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white">Our Growth Journey</h2>
            <p className="text-slate-400 text-sm mt-2">Fifteen years of continuous evolution and innovation excellence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-800 relative space-y-3">
                <div className="text-3xl font-extrabold text-cyan-400 font-mono">{item.year}</div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white">Core Pillars &amp; Principles</h2>
            <p className="text-slate-400 text-sm mt-2">What guides our solutions and team culture every single day.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3 hover:border-cyan-500/30 transition-all">
                  <div className="p-3 bg-slate-900 rounded-xl text-cyan-400 w-fit border border-slate-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{val.title}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Global Locations */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Globe className="w-4 h-4" />
            <span>Global Footprint</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">Engineering Centers Worldwide</h2>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto">
            Headquartered in Silicon Valley with development and 24/7 security monitoring hubs across North America, Europe, and Asia.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-sm font-semibold text-slate-200">
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">🇺🇸 Silicon Valley, CA</div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">🇺🇸 Dallas, TX</div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">🇬🇧 London, UK</div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">🇮🇳 Hyderabad, India</div>
          </div>
        </div>

      </div>
    </div>
  );
}
