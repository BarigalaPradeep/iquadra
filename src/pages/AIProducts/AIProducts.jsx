import React from 'react';
import Products from '../../components/Products/Products';
import { Cpu, ShieldCheck, Sparkles, Zap, CheckCircle2 } from 'lucide-react';

const comparison = [
  { feature: "Autonomous Agent Reasoning", iqua: "Native (Multi-modal)", helix: "Orchestrated", secex: "Anomaly Agents", regex: "Regulatory Agents" },
  { feature: "Deployment Model", iqua: "Cloud / On-Prem", helix: "Multi-Cloud", secex: "Perimeter Shield", regex: "SaaS / Dedicated" },
  { feature: "Security & Zero Trust", iqua: "SOC 2 & HIPAA", iqua_valid: true, helix: "ISO 27001", secex: "Zero-Trust Active", regex: "Global Audit" },
  { feature: "API Response Latency", iqua: "< 15ms", helix: "< 10ms", secex: "< 1ms", regex: "< 50ms" }
];

export default function AIProducts() {
  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            iQuadra Neural Tech
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Next-Gen Enterprise <span className="gradient-text">AI Product Suite</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Purpose-built neural products designed to modernize operations, secure zero-trust perimeters, and deliver instant business intelligence.
          </p>
        </div>

        {/* Embedded Products Component */}
        <Products />

        {/* AI Comparison Matrix */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Enterprise AI Suite Specifications</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">Cross-platform capability breakdown for technical decision makers.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-cyan-400 font-bold uppercase text-[11px]">
                  <th className="py-4 px-4">Feature / Spec</th>
                  <th className="py-4 px-4">Iqua AI</th>
                  <th className="py-4 px-4">Helix AI</th>
                  <th className="py-4 px-4">SecEX Shield</th>
                  <th className="py-4 px-4">RegEX Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/40">
                    <td className="py-4 px-4 font-bold text-white">{row.feature}</td>
                    <td className="py-4 px-4 text-cyan-300 font-mono">{row.iqua}</td>
                    <td className="py-4 px-4 text-purple-300 font-mono">{row.helix}</td>
                    <td className="py-4 px-4 text-emerald-300 font-mono">{row.secex}</td>
                    <td className="py-4 px-4 text-amber-300 font-mono">{row.regex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
