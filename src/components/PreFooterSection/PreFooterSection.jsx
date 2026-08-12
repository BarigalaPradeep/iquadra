import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Cloud, 
  ShieldCheck, 
  FileCheck, 
  ShoppingCart, 
  ArrowRight, 
  Users 
} from 'lucide-react';
import './PreFooterSection.css';

const aiProducts = [
  {
    title: "iQua.ai",
    description: "AI-powered employability and talent readiness platform.",
    link: "/ai-products#iqua-ai",
    icon: Brain,
    iconBg: "bg-purple-950/80 text-purple-400 border-purple-500/40",
    accentColor: "group-hover:text-purple-400",
    badgeColor: "border-purple-500/30 hover:border-purple-500/80"
  },
  {
    title: "Helix AI",
    description: "AI platform for cloud FinOps, security & compliance automation.",
    link: "/ai-products#helix-ai",
    icon: Cloud,
    iconBg: "bg-cyan-950/80 text-cyan-400 border-cyan-500/40",
    accentColor: "group-hover:text-cyan-400",
    badgeColor: "border-cyan-500/30 hover:border-cyan-500/80"
  },
  {
    title: "SecEx",
    description: "AI-driven security intelligence and threat detection.",
    link: "/ai-products#secex",
    icon: ShieldCheck,
    iconBg: "bg-teal-950/80 text-teal-400 border-teal-500/40",
    accentColor: "group-hover:text-teal-400",
    badgeColor: "border-teal-500/30 hover:border-teal-500/80"
  },
  {
    title: "RegEx",
    description: "AI-powered compliance management and regulatory automation.",
    link: "/ai-products#regex",
    icon: FileCheck,
    iconBg: "bg-indigo-950/80 text-indigo-400 border-indigo-500/40",
    accentColor: "group-hover:text-indigo-400",
    badgeColor: "border-indigo-500/30 hover:border-indigo-500/80"
  },
  {
    title: "Retail AI",
    description: "Intelligent solutions for modern retail transformation.",
    link: "/retail-ai",
    icon: ShoppingCart,
    iconBg: "bg-amber-950/80 text-amber-400 border-amber-500/40",
    accentColor: "group-hover:text-amber-400",
    badgeColor: "border-amber-500/30 hover:border-amber-500/80"
  }
];

export default function PreFooterSection() {
  return (
    <section className="bg-[#070b14] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden z-20 border-t border-slate-800/80" id="pre-footer">
      
      {/* Background Ambient Glow Lights */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto space-y-12 relative z-10">
        
        {/* 1. Our AI Platforms & Products Header & Cards Grid + 3D Graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Title & 5 Cards */}
          <div className="lg:col-span-8 space-y-6 reveal-left">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Our AI Platforms &amp; Products
              </h2>
              <p className="text-slate-400 text-sm sm:text-base font-medium mt-1">
                Purpose-built AI platforms that deliver real outcomes.
              </p>
            </div>

            {/* 5 Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {aiProducts.map((prod, idx) => {
                const Icon = prod.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-slate-900/60 backdrop-blur-md rounded-2xl p-4 sm:p-4.5 border ${prod.badgeColor} flex flex-col justify-between space-y-4 hover:scale-[1.03] hover:shadow-xl transition-all duration-300 group cursor-pointer hover-lift`}
                  >
                    <div className="space-y-3">
                      {/* Icon */}
                      <div className={`w-10 h-10 rounded-xl ${prod.iconBg} border flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      {/* Title */}
                      <h3 className={`text-base font-bold text-white ${prod.accentColor} transition-colors flex items-center space-x-1`}>
                        <span>{prod.title}</span>
                      </h3>

                      {/* Description */}
                      <p className="text-[11px] text-slate-300 leading-snug font-normal">
                        {prod.description}
                      </p>
                    </div>

                    {/* Explore Link */}
                    <div className="pt-2 border-t border-slate-800/80">
                      <Link
                        to={prod.link}
                        className={`inline-flex items-center space-x-1 text-xs font-bold text-slate-300 ${prod.accentColor} transition-colors group/link`}
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Ultra-Realistic 3D AI Chip Graphic with 3D Animations */}
          <div className="lg:col-span-4 flex items-center justify-center pt-6 lg:pt-0 reveal-right delay-200">
            <div className="relative w-full max-w-[380px] h-[300px] flex items-center justify-center group perspective-1000">
              
              {/* Animated Concentric Neon Light Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 rounded-full border border-purple-500/20 animate-ping opacity-30" />
                <div className="w-80 h-80 rounded-full border border-cyan-500/20 animate-pulse opacity-20" />
                <div className="w-72 h-36 bg-purple-600/20 rounded-full blur-2xl animate-pulse" />
              </div>

              {/* 3D Floating Graphic Image */}
              <div className="relative z-10 w-full h-full flex items-center justify-center animate-3d-chip-float">
                <img
                  src="/images/ai-chip-3d.png"
                  alt="3D AI Chip Processor Graphic"
                  className="w-full h-full object-contain drop-shadow-[0_15px_35px_rgba(168,85,247,0.45)] group-hover:drop-shadow-[0_25px_50px_rgba(0,240,255,0.75)] group-hover:scale-105 transition-all duration-500 rounded-2xl"
                />
              </div>

            </div>
          </div>

        </div>

        {/* 2. Ready to build what's next? White CTA Banner */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-slate-100 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 hover:shadow-purple-500/10 transition-all reveal-zoom delay-300">
          
          {/* Left Title & Text */}
          <div className="space-y-1 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Ready to build what&apos;s next?
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              Meet our team and start a conversation about your AI and IT transformation goals.
            </p>
          </div>

          {/* Center Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 shrink-0 btn-shimmer hover-lift"
            >
              <span>Talk to Our AI Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/it-services"
              className="px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-400 rounded-xl transition-all flex items-center space-x-2 shrink-0 shadow-sm hover-lift"
            >
              <span>Explore IT Services</span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </Link>
          </div>

          {/* Right Partner Badge */}
          <div className="flex items-center space-x-3 text-left border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6 shrink-0 max-w-xs">
            <div className="w-11 h-11 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 shrink-0 shadow-sm">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-slate-600 leading-snug">
              We partner with enterprises to engineer intelligent outcomes that scale.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
