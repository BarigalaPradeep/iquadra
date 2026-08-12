import React, { useState } from 'react';
import { industriesData } from '../../data/industries';
import { ShoppingBag, Activity, Landmark, Truck, Wifi, Factory, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  ShoppingBag,
  Activity,
  Landmark,
  Truck,
  Wifi,
  Factory
};

export default function Industries() {
  const [activeId, setActiveId] = useState(industriesData[0].id);

  const activeIndustry = industriesData.find(i => i.id === activeId) || industriesData[0];
  const IconComponent = iconMap[activeIndustry.icon] || ShoppingBag;

  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Domain Specialization
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Tailored Industry <span className="gradient-text">AI &amp; IT Solutions</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Every sector faces distinct compliance, performance, and security challenges. Discover how iQuadra delivers specialized solutions for your industry.
          </p>
        </div>

        {/* Industry Switcher Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {industriesData.map(ind => {
            const Icon = iconMap[ind.icon] || ShoppingBag;
            const isActive = ind.id === activeId;

            return (
              <button
                key={ind.id}
                onClick={() => setActiveId(ind.id)}
                className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center space-y-2 transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-cyan-950 to-slate-900 border-cyan-500 text-white shadow-xl shadow-cyan-950/50'
                    : 'glass-card border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span className="text-xs font-bold">{ind.title.split('&')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Hero Spotlight */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-cyan-950 rounded-xl text-cyan-400 border border-cyan-500/30">
                <IconComponent className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-white">{activeIndustry.title}</h2>
                <p className="text-xs font-semibold text-cyan-400 mt-0.5">{activeIndustry.tagline}</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {activeIndustry.description}
            </p>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Industry Capabilities</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeIndustry.highlights.map((h, i) => (
                  <div key={i} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs font-semibold text-cyan-300 flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-md"
              >
                <span>Request {activeIndustry.title.split('&')[0]} Architecture Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 space-y-4">
              <div className="text-xs font-mono text-cyan-400">COMPLIANCE &amp; SECURITY GUARANTEE</div>
              <div className="text-xl font-bold text-white">Full Regulatory Alignment</div>
              <p className="text-slate-400 text-xs leading-relaxed">
                All solution deployments adhere strictly to industry standards (HIPAA, SOC 2 Type II, PCI-DSS, ISO 27001, and GDPR).
              </p>
              <div className="pt-2 text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero-Trust Enterprise Default</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
