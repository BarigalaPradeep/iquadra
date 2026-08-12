import React from 'react';
import { Cpu, Terminal, Database, Cloud, Layers, Shield, Code2, Workflow } from 'lucide-react';

const techStack = [
  { name: "Python & PyTorch", category: "AI & Deep Learning", icon: Terminal, color: "text-cyan-400" },
  { name: "Oracle Cloud ERP", category: "Enterprise ERP", icon: Cloud, color: "text-blue-400" },
  { name: "Full Stack Java & Spring", category: "Enterprise Engineering", icon: Code2, color: "text-purple-400" },
  { name: "Snowflake & Databricks", category: "Data Engineering", icon: Database, color: "text-pink-400" },
  { name: "Kubernetes & Docker", category: "DevOps & Multi-Cloud", icon: Layers, color: "text-sky-400" },
  { name: "SAFe Agile Systems", category: "Quality Engineering", icon: Workflow, color: "text-emerald-400" },
  { name: "Zero-Trust SecEX", category: "Cybersecurity", icon: Shield, color: "text-amber-400" },
  { name: "Iqua AI & LLMOps", category: "Generative Intelligence", icon: Cpu, color: "text-indigo-400" },
];

export default function Technologies() {
  return (
    <section className="py-24 bg-[#070b14] border-t border-slate-800/80 relative overflow-hidden" id="technologies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Enterprise Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Next-Gen Technology Stack
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Battle-tested frameworks, machine learning engines, and multi-cloud platforms engineered for extreme enterprise scale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all transform hover:-translate-y-1 space-y-3"
              >
                <div className="p-3 bg-slate-900/80 rounded-xl w-fit border border-slate-800">
                  <Icon className={`w-6 h-6 ${tech.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{tech.name}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">{tech.category}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
