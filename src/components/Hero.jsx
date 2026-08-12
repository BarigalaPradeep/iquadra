import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Cloud,
  BarChart3,
  Code2,
  Infinity as InfinityIcon,
  Users,
  Sparkles,
  Cpu,
  Layers,
  ShieldCheck,
  Workflow,
  Terminal
} from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import './Hero/Hero.css';

// Bottom Bar Feature Items matching reference screenshot
const bottomFeatures = [
  { icon: Sparkles, label: "AI-First Transformation" },
  { icon: Workflow, label: "Agentic Workflows" },
  { icon: Cloud, label: "Oracle Cloud ERP" },
  { icon: Code2, label: "Full Stack Java" },
  { icon: Terminal, label: "Python & Data Sciences" },
  { icon: Cpu, label: "SAFe Agile" },
  { icon: ShieldCheck, label: "Quality Engineering" },
  { icon: InfinityIcon, label: "DevOps" },
  { icon: Users, label: "Staff Augmentation" },
  { icon: Brain, label: "Retail AI" },
  { icon: Layers, label: "Cloud Engineering" },
  { icon: Sparkles, label: "iQua.ai" },
  { icon: Workflow, label: "Helix AI" },
];

export default function Hero() {
  const [activeHoverNode, setActiveHoverNode] = useState(null);

  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden bg-[#070b14] flex flex-col justify-between" id="hero">

      {/* Dynamic Living Animated Background */}
      <AnimatedBackground />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column Text Content */}
          <div className="lg:col-span-6 space-y-6 text-left">

            {/* Main Title */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold text-white tracking-tight leading-[1.08]">
                AI-First<br />
                Enterprise<br />
                <span className="hero-gradient-text">
                  Transformation
                </span>
              </h1>
            </div>

            {/* Sub-headline & Description */}
            <div className="space-y-3 pt-1">
              <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                AI systems that transform enterprises end to end.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                From strategy to deployment, iQuadra delivers AI platforms, agentic workflows, Oracle Cloud ERP, Full Stack Java, Data Sciences, DevOps, and SAFe Agile services for enterprises ready to scale.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/contact"
                className="px-6 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 shrink-0"
              >
                <span>Talk to Our AI Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/it-services"
                className="px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 bg-slate-900/60 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-500 rounded-xl transition-all flex items-center space-x-2 shrink-0"
              >
                <span>Explore IT Services</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

          </div>

          {/* Right Column 3D Metallic Glowing Pedestal & Neural Node Graphic (Pure Vector SVG Engine) */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-4 lg:pt-0">

            <div className="relative w-full max-w-[650px] h-[500px] flex items-center justify-center">

              {/* 1. Vector 3D Metallic Pedestal Stage & Neural Lines SVG */}
              <svg
                className={`w-full h-full hero-pedestal-artwork select-none transition-transform duration-500 ${activeHoverNode ? 'scale-[1.02]' : 'scale-100'}`}
                viewBox="0 0 650 500"
                fill="none"
              >
                <defs>
                  {/* Metallic Ring Gradient */}
                  <linearGradient id="ringGradFinal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00f0ff" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>

                  {/* 3D Pedestal Wall Skirt Vertical Gradients */}
                  <linearGradient id="pedestalWallGrad3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#0f172a" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#030712" stopOpacity="1" />
                  </linearGradient>

                  <linearGradient id="pedestalWallGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e1065" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#1e1b4b" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#090d16" stopOpacity="1" />
                  </linearGradient>

                  <linearGradient id="pedestalWallGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#312e81" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="0.98" />
                  </linearGradient>

                  {/* 3D Pedestal Top Surface Gradients */}
                  <linearGradient id="topSurfaceGrad3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>

                  <linearGradient id="topSurfaceGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#312e81" />
                    <stop offset="100%" stopColor="#1e1b4b" />
                  </linearGradient>

                  <linearGradient id="topSurfaceGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4338ca" />
                    <stop offset="100%" stopColor="#1e1b4b" />
                  </linearGradient>

                  {/* Glowing Filter */}
                  <filter id="cyanGlowFinal" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Background Telemetry Circuit Lines */}
                <g opacity="0.25" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4">
                  <path d="M 80 150 L 250 150 L 300 200" />
                  <path d="M 570 150 L 400 150 L 350 200" />
                  <path d="M 80 380 L 220 380 L 280 340" />
                  <path d="M 570 380 L 430 380 L 370 340" />
                  <circle cx="250" cy="150" r="3" fill="#38bdf8" />
                  <circle cx="400" cy="150" r="3" fill="#a855f7" />
                </g>

                {/* Animated Dashed Neural Connection Lines */}
                <path d="M 180 85 L 260 85 C 280 85, 290 140, 305 160" stroke="#00f0ff" strokeWidth={activeHoverNode === 'node-1' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-1' ? '1' : '0.6'} />
                <path d="M 210 215 L 285 215" stroke="#38bdf8" strokeWidth={activeHoverNode === 'node-2' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-2' ? '1' : '0.6'} />
                <path d="M 180 345 L 260 345 C 280 345, 290 280, 305 250" stroke="#a855f7" strokeWidth={activeHoverNode === 'node-3' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-3' ? '1' : '0.6'} />

                <path d="M 470 85 L 390 85 C 370 85, 360 140, 345 160" stroke="#a855f7" strokeWidth={activeHoverNode === 'node-4' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-4' ? '1' : '0.6'} />
                <path d="M 440 215 L 365 215" stroke="#6366f1" strokeWidth={activeHoverNode === 'node-5' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-5' ? '1' : '0.6'} />
                <path d="M 470 345 L 390 345 C 370 345, 360 280, 345 250" stroke="#00f0ff" strokeWidth={activeHoverNode === 'node-6' ? '2.5' : '1.5'} strokeDasharray="5 5" className="animate-dash-flow" opacity={activeHoverNode === 'node-6' ? '1' : '0.6'} />

                {/* Floor Telemetry Concentric Glow Circles */}
                <ellipse cx="325" cy="435" rx="245" ry="48" stroke="#00f0ff" strokeWidth="1.5" fill="none" opacity="0.2" strokeDasharray="6 6" className="animate-dash-flow" />
                <ellipse cx="325" cy="445" rx="275" ry="54" stroke="#a855f7" strokeWidth="1" fill="none" opacity="0.12" />

                {/* ------------------- 3D STACKED PEDESTAL STAGE (3 TIERS) ------------------- */}

                {/* TIER 3 (BOTTOM WIDE BASE PEDESTAL STEP) */}
                <g className="animate-pedestal-pulse">
                  {/* Tier 3 Top Surface Cap */}
                  <ellipse cx="325" cy="395" rx="210" ry="42" fill="url(#topSurfaceGrad3)" stroke="#334155" strokeWidth="1" />
                  {/* Tier 3 3D Front Cylinder Wall / Skirt */}
                  <path d="M 115 395 A 210 42 0 0 0 535 395 L 535 418 A 210 42 0 0 1 115 418 Z" fill="url(#pedestalWallGrad3)" />
                  {/* TIER 3 BOTTOM FRONT RIM NEON LIGHT LINE (ON FRONT SIDE & BOTTOM SIDE OF PEDESTAL BASE) */}
                  <path d="M 115 418 A 210 42 0 0 0 535 418" stroke="url(#ringGradFinal)" strokeWidth="8" fill="none" filter="url(#cyanGlowFinal)" />
                  {/* Tier 3 Animated Light Beam Sweep */}
                  <path d="M 115 418 A 210 42 0 0 0 535 418" stroke="#00f0ff" strokeWidth="3" fill="none" className="animate-neon-beam" />
                  {/* Tier 3 Inner White Core Highlight */}
                  <path d="M 115 418 A 210 42 0 0 0 535 418" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.6" />
                </g>

                {/* TIER 2 (MIDDLE PEDESTAL STEP) */}
                <g>
                  {/* Tier 2 Top Surface Cap */}
                  <ellipse cx="325" cy="362" rx="170" ry="34" fill="url(#topSurfaceGrad2)" stroke="#475569" strokeWidth="1" />
                  {/* Tier 2 3D Front Cylinder Wall / Skirt */}
                  <path d="M 155 362 A 170 34 0 0 0 495 362 L 495 380 A 170 34 0 0 1 155 380 Z" fill="url(#pedestalWallGrad2)" />
                  {/* TIER 2 BOTTOM FRONT RIM NEON LIGHT LINE (ON FRONT SIDE & BOTTOM SIDE OF STEP 2) */}
                  <path d="M 155 380 A 170 34 0 0 0 495 380" stroke="url(#ringGradFinal)" strokeWidth="7" fill="none" filter="url(#cyanGlowFinal)" />
                  {/* Tier 2 Animated Light Beam Sweep */}
                  <path d="M 155 380 A 170 34 0 0 0 495 380" stroke="#a855f7" strokeWidth="2.5" fill="none" className="animate-neon-beam" />
                  {/* Tier 2 Inner White Core Highlight */}
                  <path d="M 155 380 A 170 34 0 0 0 495 380" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.6" />
                </g>

                {/* TIER 1 (TOP PEDESTAL STEP) */}
                <g>
                  {/* Tier 1 Top Surface Cap */}
                  <ellipse cx="325" cy="332" rx="135" ry="26" fill="url(#topSurfaceGrad1)" stroke="#64748b" strokeWidth="1" />
                  {/* Tier 1 3D Front Cylinder Wall / Skirt */}
                  <path d="M 190 332 A 135 26 0 0 0 460 332 L 460 346 A 135 26 0 0 1 190 346 Z" fill="url(#pedestalWallGrad1)" />
                  {/* TIER 1 BOTTOM FRONT RIM NEON LIGHT LINE */}
                  <path d="M 190 346 A 135 26 0 0 0 460 346" stroke="url(#ringGradFinal)" strokeWidth="6" fill="none" filter="url(#cyanGlowFinal)" />
                  {/* Tier 1 Inner White Core Highlight */}
                  <path d="M 190 346 A 135 26 0 0 0 460 346" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.6" />
                </g>

                {/* Central Metallic Glowing Ring (with 3D Floating Animation) */}
                <g className="animate-ring-float">
                  <circle cx="325" cy="205" r="110" stroke="url(#ringGradFinal)" strokeWidth="13" fill="#070b14" filter="url(#cyanGlowFinal)" />
                  <circle cx="325" cy="205" r="102" stroke="#ffffff" strokeWidth="1.5" opacity="0.3" fill="none" />

                  {/* Center iQuadra Text Logo with Ascending Rocket Icon */}
                  <g transform="translate(325, 195)">
                    <text x="-48" y="6" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="26" fill="#FFFFFF" letter-spacing="-0.5">iQuadra</text>

                    {/* Official Ascending Rocket Icon */}
                    <g transform="translate(38, -22) scale(0.75)">
                      <path d="M12 2C16 2 20 6 20 10C20 13 18 16 15 18L13 22L11 20L9 22L7 18C4 16 2 13 2 10C2 6 6 2 10 2H12Z" fill="#a855f7" />
                      <path d="M10 6A2 2 0 1 0 10 10A2 2 0 1 0 10 6Z" fill="#FFFFFF" />
                      <path d="M11 20L9 25L13 22Z" fill="#00f0ff" />
                    </g>

                    <text x="0" y="27" text-anchor="middle" font-family="'Inter', sans-serif" font-weight="600" font-size="9" fill="#cbd5e1" letter-spacing="0.4">
                      AI. ANYWHERE.
                    </text>
                    <text x="0" y="38" text-anchor="middle" font-family="'Inter', sans-serif" font-weight="600" font-size="9" fill="#cbd5e1" letter-spacing="0.4">
                      EVERYWHERE.
                    </text>
                  </g>
                </g>
              </svg>

              {/* 2. HTML OVERLAY CALLOUT NODES (6 Service Items) */}

              {/* NODE 1: TOP LEFT */}
              <div
                className="absolute top-[13%] left-[1%] sm:left-[3%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-1"
                onMouseEnter={() => setActiveHoverNode('node-1')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="text-right">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors whitespace-nowrap">AI Platforms &amp;</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">Agentic Workflows</div>
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-cyan-400 shadow-lg shadow-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.8)] transition-all shrink-0">
                  <Brain className="w-5 h-5" />
                </div>
              </div>

              {/* NODE 2: MIDDLE LEFT */}
              <div
                className="absolute top-[41%] left-[-1%] sm:left-[1%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-2"
                onMouseEnter={() => setActiveHoverNode('node-2')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="text-right">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors whitespace-nowrap">Oracle Cloud ERP</div>
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-cyan-400 shadow-lg shadow-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.8)] transition-all shrink-0">
                  <Cloud className="w-5 h-5" />
                </div>
              </div>

              {/* NODE 3: BOTTOM LEFT */}
              <div
                className="absolute top-[68%] left-[1%] sm:left-[3%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-3"
                onMouseEnter={() => setActiveHoverNode('node-3')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="text-right">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors whitespace-nowrap">Data Sciences &amp;</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">AI Engineering</div>
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-cyan-400 shadow-lg shadow-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.8)] transition-all shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
              </div>

              {/* NODE 4: TOP RIGHT */}
              <div
                className="absolute top-[13%] right-[1%] sm:right-[3%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-4"
                onMouseEnter={() => setActiveHoverNode('node-4')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-purple-500 shadow-lg shadow-purple-500/40 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300 transition-colors whitespace-nowrap">Full Stack Java &amp;</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">Modern Apps</div>
                </div>
              </div>

              {/* NODE 5: MIDDLE RIGHT */}
              <div
                className="absolute top-[41%] right-[-1%] sm:right-[1%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-5"
                onMouseEnter={() => setActiveHoverNode('node-5')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-purple-500 shadow-lg shadow-purple-500/40 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all shrink-0">
                  <InfinityIcon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300 transition-colors whitespace-nowrap">DevOps &amp;</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">Cloud Engineering</div>
                </div>
              </div>

              {/* NODE 6: BOTTOM RIGHT */}
              <div
                className="absolute top-[68%] right-[1%] sm:right-[3%] z-10 flex items-center space-x-2.5 cursor-pointer group animate-node-6"
                onMouseEnter={() => setActiveHoverNode('node-6')}
                onMouseLeave={() => setActiveHoverNode(null)}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#080d1a]/95 backdrop-blur-md border-2 border-purple-500 shadow-lg shadow-purple-500/40 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300 transition-colors whitespace-nowrap">SAFe Agile &amp;</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">Quality Engineering</div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Feature White Pill Bar matching reference design */}
        <div className="mt-14 w-full">
          <div className="bg-white rounded-[24px] p-4 sm:p-5 shadow-2xl border border-slate-100 bottom-pill-bar">
            <div className="flex items-center justify-between overflow-x-auto divide-x divide-slate-200 text-slate-800 scrollbar-none">
              {bottomFeatures.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center px-4 sm:px-6 py-1 shrink-0 bottom-pill-item cursor-pointer text-center group"
                  >
                    <Icon className="w-5 h-5 text-indigo-600 group-hover:text-purple-600 transition-colors mb-1.5" />
                    <span className="text-[11px] font-bold text-slate-800 whitespace-nowrap group-hover:text-indigo-600 transition-colors">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
