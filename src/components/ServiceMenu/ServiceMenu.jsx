import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/services';
import { Cloud, ShieldCheck, Code2, Database, Cpu, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';
import './ServiceMenu.css';

const iconMap = {
  Cloud,
  ShieldCheck,
  Code2,
  Database,
  Cpu,
  Bot
};

export default function ServiceMenu() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredServices = activeTab === 'all' 
    ? servicesData 
    : servicesData.filter(s => s.id === activeTab);

  return (
    <section className="py-24 bg-[#0c1220] relative overflow-hidden" id="services-menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 reveal-on-scroll">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Core IT Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Enterprise Digital Transformation &amp; IT Services
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We deliver robust, high-performance IT infrastructure and modern application architecture engineered for extreme reliability and scale.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                : 'glass-card text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            All Services
          </button>
          {servicesData.map(service => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === service.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                  : 'glass-card text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              {service.title.split('&')[0]}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => {
            const IconComponent = iconMap[service.icon] || Cloud;

            return (
              <div
                key={service.id}
                className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 service-card flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-gradient-to-br from-cyan-950 to-slate-900 border border-cyan-500/30 rounded-xl text-cyan-400 shadow-md">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800/80 text-cyan-300 border border-slate-700">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-cyan-400/90 font-medium mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-300 space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Link */}
                <div className="pt-6 mt-6 border-t border-slate-800/60">
                  <Link
                    to={`/it-services#${service.id}`}
                    className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300 space-x-1.5 transition-colors group"
                  >
                    <span>Learn More Solutions</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center">
          <Link
            to="/it-services"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-200 glass-card border border-slate-700 hover:border-cyan-500/50 hover:text-white transition-all shadow-lg"
          >
            <span>Explore Full Enterprise IT Services Catalog</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </Link>
        </div>

      </div>
    </section>
  );
}
