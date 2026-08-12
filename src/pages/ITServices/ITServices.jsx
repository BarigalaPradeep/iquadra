import React, { useState } from 'react';
import { servicesData } from '../../data/services';
import { Cloud, ShieldCheck, Code2, Database, Cpu, Bot, CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  Cloud,
  ShieldCheck,
  Code2,
  Database,
  Cpu,
  Bot
};

export default function ITServices() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Enterprise IT Portfolio
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            High-Performance <span className="gradient-text">IT Services</span> &amp; Modernization
          </h1>
          <p className="text-slate-300 text-lg">
            From multi-cloud infrastructure automation to zero-trust cybersecurity and custom application development, we power resilient enterprise operations.
          </p>
        </div>

        {/* Detailed Service Cards Grid */}
        <div className="space-y-12">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.icon] || Cloud;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.id}
                className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 flex flex-col lg:flex-row gap-8 items-center justify-between hover:border-cyan-500/30 transition-all"
              >
                <div className={`space-y-6 flex-1 ${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center space-x-3">
                    <div className="p-3.5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl text-slate-950 shadow-lg">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-cyan-300 border border-slate-700">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {service.title}
                    </h2>
                    <p className="text-sm font-semibold text-cyan-400 mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-md"
                    >
                      <span>Inquire About {service.title.split('&')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className={`w-full lg:w-5/12 ${!isEven ? 'lg:order-1' : ''}`}>
                  <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 space-y-4 text-center">
                    <div className="text-xs font-mono text-cyan-400 uppercase">SLA &amp; Performance Standard</div>
                    <div className="text-3xl font-extrabold text-white">Dedicated Engineering Team</div>
                    <p className="text-slate-400 text-xs">
                      Assigned senior architects, automated CI/CD deployment pipelines, and 24/7 monitoring telemetry.
                    </p>
                    <div className="pt-2 text-xs font-bold text-cyan-300 flex items-center justify-center space-x-2">
                      <PhoneCall className="w-4 h-4" />
                      <span>Direct Tech Advisory Available</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
