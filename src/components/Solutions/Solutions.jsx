import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Cloud, Code2, Layers, Database, Cpu, ArrowRight } from 'lucide-react';
import './Solutions.css';

const solutionsList = [
  {
    icon: Brain,
    title: "AI Transformation",
    description: "Empower your enterprise with autonomous agentic workflows, fine-tuned LLM architectures, and generative intelligence.",
    tag: "Generative AI",
    color: "from-purple-500 to-indigo-600",
    borderColor: "hover:border-purple-500/50"
  },
  {
    icon: Cloud,
    title: "Cloud Transformation",
    description: "Modernize legacy systems with multi-cloud Oracle, AWS, and Azure migrations optimized for zero-downtime scale.",
    tag: "Cloud Native",
    color: "from-cyan-500 to-blue-600",
    borderColor: "hover:border-cyan-500/50"
  },
  {
    icon: Code2,
    title: "Digital Engineering",
    description: "Build robust, high-frequency Full Stack Java and Python web applications engineered for extreme reliability.",
    tag: "Full Stack",
    color: "from-blue-500 to-cyan-500",
    borderColor: "hover:border-blue-500/50"
  },
  {
    icon: Layers,
    title: "Enterprise Applications",
    description: "Implement enterprise ERP, CRM, and Oracle Cloud solutions tailored to streamline core operational workflows.",
    tag: "Oracle Cloud ERP",
    color: "from-indigo-500 to-purple-600",
    borderColor: "hover:border-indigo-500/50"
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Turn raw telemetry and transactional data into actionable predictive insights with modern data pipeline engineering.",
    tag: "Big Data",
    color: "from-emerald-500 to-teal-600",
    borderColor: "hover:border-emerald-500/50"
  },
  {
    icon: Cpu,
    title: "Intelligent Automation",
    description: "Accelerate software delivery and infrastructure operations with automated SAFe Agile pipelines and CI/CD DevOps.",
    tag: "DevOps & SAFe",
    color: "from-pink-500 to-purple-600",
    borderColor: "hover:border-pink-500/50"
  }
];

export default function Solutions() {
  return (
    <section className="py-24 bg-[#070b14] relative border-b border-slate-800/80" id="solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-on-scroll">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Enterprise Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            End-to-End Digital Solutions for Scale
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Architected to solve complex enterprise challenges through intelligent technology platforms and engineering.
          </p>
        </div>

        {/* 6-Card Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutionsList.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div
                key={idx}
                className={`glass-card rounded-2xl p-7 border border-slate-800 ${sol.borderColor} enterprise-card-hover flex flex-col justify-between group relative overflow-hidden`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sol.color} p-2.5 flex items-center justify-center text-slate-950 font-bold shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-slate-950" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800/80 text-cyan-300 border border-slate-700">
                      {sol.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                    {sol.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {sol.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  <Link
                    to="/it-services"
                    className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300 space-x-1.5 transition-colors group/link"
                  >
                    <span>Learn More Solution</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
