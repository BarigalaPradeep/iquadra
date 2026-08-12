import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Cloud, ArrowRight, CheckCircle2 } from 'lucide-react';
import './WhatWeDo.css';

export default function WhatWeDo() {
  return (
    <section className="py-24 bg-[#090d16] relative" id="what-we-do">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-on-scroll">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Core Capability Focus
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            What We Do
          </h2>
          <p className="text-slate-400 text-lg font-medium">
            Two powerful verticals. One trusted partner.
          </p>
        </div>

        {/* 2-Column Vertical Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Card 1: AI & Intelligent Automation */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-purple-500/20 hover:border-purple-500/50 enterprise-card-hover flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-colors" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-3 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
                  <Brain className="w-8 h-8" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/80 uppercase tracking-wider">
                  AI Vertical
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  AI &amp; Intelligent Automation
                </h3>
                <p className="text-slate-300 text-base leading-relaxed mt-3">
                  We design and deliver AI platforms, agentic workflows, Retail AI, and our proprietary products — iQua.ai and Helix AI — for enterprise organizations ready to operationalize AI at scale.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-sm text-slate-300">
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Agentic AI Workflows &amp; Custom LLM Integration</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Retail AI &amp; Intelligent Recommendation Engines</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>iQua.ai &amp; Helix AI Enterprise Platforms</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800/60 relative z-10">
              <Link
                to="/ai-products"
                className="inline-flex items-center space-x-2 text-base font-bold text-purple-400 hover:text-purple-300 transition-colors group/btn"
              >
                <span>Explore AI Products</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Enterprise IT Services */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-cyan-500/20 hover:border-cyan-500/50 enterprise-card-hover flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-colors" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 p-3 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
                  <Cloud className="w-8 h-8 text-slate-950" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/80 uppercase tracking-wider">
                  Services Vertical
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Enterprise IT Services
                </h3>
                <p className="text-slate-300 text-base leading-relaxed mt-3">
                  From Full Stack Java and Python to Oracle Cloud, DevOps, Data Engineering, Quality Engineering, and SAFe Agile — iQuadra IT's services keep your enterprise moving.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-sm text-slate-300">
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Oracle Cloud ERP &amp; Full Stack Java Architectures</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Data Sciences, Python &amp; Multi-Cloud DevOps</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>SAFe Agile Engineering &amp; Quality Automation</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800/60 relative z-10">
              <Link
                to="/it-services"
                className="inline-flex items-center space-x-2 text-base font-bold text-cyan-400 hover:text-cyan-300 transition-colors group/btn"
              >
                <span>Explore IT Services</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
