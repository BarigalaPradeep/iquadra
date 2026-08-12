import React from 'react';

const projects = [
  {
    client: "Global Fortune 50 Retailer",
    title: "Autonomous POS & Smart Store Inventory Engine",
    metric: "35% Increase in Margin",
    description: "Deployed Retail AI vision models across 450 stores, eliminating checkout friction and reducing inventory stockout loss by $18M annually.",
    tags: ["Retail AI", "Computer Vision", "Oracle Cloud"]
  },
  {
    client: "Tier-1 Financial Institution",
    title: "Zero-Trust SecEX Anomaly Defense & Compliance",
    metric: "99.999% Fraud Neutralization",
    description: "Implemented real-time AI threat scanning across 50M daily banking transactions with zero false-positive disruption to real users.",
    tags: ["SecEX Shield", "Zero-Trust", "RegEX"]
  },
  {
    client: "Global Health System",
    title: "Multi-Agent RAG Clinical Decision Copilot",
    metric: "10x Faster Audit Speed",
    description: "Engineered HIPAA-compliant Iqua AI document agents analyzing 1.2M patient records for immediate diagnosis verification.",
    tags: ["Iqua AI", "RAG Intelligence", "HIPAA"]
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 bg-[#090d16] border-t border-slate-800/80 relative" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-500/30 text-xs font-bold text-purple-400 uppercase tracking-widest">
            Proven Results
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Enterprise Case Studies &amp; Projects
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how iQuadra delivers transformative AI platforms and cloud architecture for global market leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between hover:border-purple-500/40 transition-all space-y-6"
            >
              <div className="space-y-4">
                <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  {project.client}
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">
                  {project.title}
                </h3>
                <div className="inline-block px-3 py-1 rounded-lg bg-emerald-950/80 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  ⚡ {project.metric}
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-semibold px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
