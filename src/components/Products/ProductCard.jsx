import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, ShieldCheck, Cpu, Zap, ExternalLink } from 'lucide-react';

export default function ProductCard({ product, onDemoClick }) {
  return (
    <div className="glass-card rounded-2xl border border-slate-800 p-6 lg:p-8 hover:border-cyan-500/40 transition-all flex flex-col lg:flex-row gap-8 items-center justify-between">
      
      {/* Product Information */}
      <div className="flex-1 space-y-6">
        
        <div className="flex items-center space-x-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">
            {product.category}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            ID: {product.id}
          </span>
        </div>

        <div>
          <h3 className="text-2xl lg:text-3xl font-extrabold text-white">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-cyan-400 mt-1">
            {product.tagline}
          </p>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed">
          {product.description}
        </p>

        {/* Feature Checkmarks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {product.keyFeatures.map((feat, idx) => (
            <div key={idx} className="flex items-center space-x-2 text-xs text-slate-200">
              <div className="w-4 h-4 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-cyan-400" />
              </div>
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Stats Pill Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
          {Object.entries(product.stats).map(([key, val], idx) => (
            <div key={idx} className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
              <span className="text-slate-400 uppercase text-[10px] font-bold block">{key}</span>
              <span className="text-white font-bold text-sm">{val}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center space-x-4 pt-2">
          <button
            onClick={() => onDemoClick(product)}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-md shadow-cyan-500/20 transition-all flex items-center space-x-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Request Live Demo</span>
          </button>
        </div>

      </div>

      {/* Product Image Visual */}
      <div className="w-full lg:w-5/12 shrink-0">
        <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />
        </div>
      </div>

    </div>
  );
}
