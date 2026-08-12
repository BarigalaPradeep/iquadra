import React from 'react';
import { 
  Sparkles, 
  Workflow, 
  Cloud, 
  Code2, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Infinity as InfinityIcon, 
  Users, 
  Brain, 
  Layers,
  Send,
  FlaskConical
} from 'lucide-react';
import './FeatureStatsBar.css';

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

const heroStats = [
  {
    value: "70%",
    label: "Reduction in screening time",
    icon: Send,
    bgGradient: "from-indigo-600 via-purple-600 to-indigo-500",
  },
  {
    value: "28%",
    label: "Average cloud cost reduction",
    icon: Cloud,
    bgGradient: "from-sky-400 via-blue-500 to-cyan-500",
  },
  {
    value: "500+",
    label: "Enterprise clients served",
    icon: Users,
    bgGradient: "from-teal-400 to-emerald-500",
  },
  {
    value: "20%",
    label: "Revenue invested in R&D",
    icon: FlaskConical,
    bgGradient: "from-amber-400 via-orange-500 to-amber-500",
  },
];

export default function FeatureStatsBar() {
  return (
    <section className="relative bg-[#070b14] py-8 z-20 overflow-hidden" id="feature-stats">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        {/* Top Service Pill Bar */}
        <div className="bg-white rounded-[24px] p-4 sm:p-5 shadow-2xl border border-slate-100 feature-pill-bar">
          <div className="flex items-center justify-between overflow-x-auto divide-x divide-slate-200 text-slate-800 scrollbar-none">
            {bottomFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center justify-center px-4 sm:px-6 py-1 shrink-0 feature-pill-item cursor-pointer text-center group"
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

        {/* Bottom Stats Card Bar */}
        <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-slate-200">
            {heroStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex items-center space-x-4 px-4 sm:px-6 py-1">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${stat.bgGradient} flex items-center justify-center text-white shadow-md shrink-0`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 leading-none mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-600 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
