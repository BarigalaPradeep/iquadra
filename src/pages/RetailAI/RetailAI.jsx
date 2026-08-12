import React, { useState } from 'react';
import { ShoppingBag, TrendingUp, ShieldCheck, Cpu, ArrowRight, CheckCircle2, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RetailAI() {
  const [storeCount, setStoreCount] = useState(25);
  const [avgRevenue, setAvgRevenue] = useState(2); // millions

  // Calculate estimated savings
  const estimatedSavings = Math.round(storeCount * avgRevenue * 0.08 * 100) / 100; // 8% operational uplift

  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-950/60 border border-pink-500/30 text-xs font-bold text-pink-400 uppercase tracking-widest">
            Retail Intelligence Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Next-Gen <span className="gradient-text">Retail AI</span> &amp; Smart Store Automation
          </h1>
          <p className="text-slate-300 text-lg">
            Empower physical stores and e-commerce platforms with computer-vision checkout, predictive demand forecasting, and autonomous inventory replenishment.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-4">
            <div className="p-3 bg-pink-950 rounded-xl text-pink-400 w-fit border border-pink-500/30">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Frictionless Autonomous POS</h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Computer-vision camera arrays automatically identify cart items in real time, enabling zero-wait checkout and reducing cashier overhead by 65%.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-4">
            <div className="p-3 bg-cyan-950 rounded-xl text-cyan-400 w-fit border border-cyan-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Hyper-Local Demand Forecasting</h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Neural algorithms analyze regional weather, foot traffic patterns, and economic trends to optimize stock replenishment and prevent out-of-stock events.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-4">
            <div className="p-3 bg-purple-950 rounded-xl text-purple-400 w-fit border border-purple-500/30">
              <Cpu className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Dynamic Pricing Engine</h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Automated algorithmic price adjustments across e-commerce channels and electronic shelf labels to maximize gross margin and clear seasonal inventory.
            </p>
          </div>
        </div>

        {/* Interactive ROI Estimator */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 text-pink-400 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-4 h-4" />
              <span>Interactive Retail ROI Estimator</span>
            </div>

            <h2 className="text-3xl font-extrabold text-white">
              Estimate Your Operational Uplift
            </h2>

            <div className="space-y-4 pt-2">
              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Number of Retail Locations</span>
                  <span className="text-pink-400 font-bold font-mono">{storeCount} Stores</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="200"
                  value={storeCount}
                  onChange={(e) => setStoreCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Average Store Annual Revenue</span>
                  <span className="text-pink-400 font-bold font-mono">${avgRevenue}M / Year</span>
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={avgRevenue}
                  onChange={(e) => setAvgRevenue(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-pink-950/40 via-slate-900 to-slate-950 border border-pink-500/30 text-center space-y-4">
              <div className="text-xs text-slate-400 uppercase tracking-widest">Projected Annual Savings</div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono">
                ${estimatedSavings}M
              </div>
              <p className="text-xs text-slate-300">
                Based on an 8% average reduction in inventory shrinkage, checkout labor, and stockout loss.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-300 hover:to-purple-400 transition-all shadow-lg"
              >
                <span>Request Custom ROI Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
