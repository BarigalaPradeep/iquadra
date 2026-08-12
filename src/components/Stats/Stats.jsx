import React, { useState, useEffect, useRef } from 'react';
import { Clock, TrendingDown, Users, Sparkles } from 'lucide-react';
import './Stats.css';

const statsList = [
  {
    target: 70,
    unit: '%',
    label: 'Reduction in Screening Time',
    description: 'AI-driven candidate matching & automated workflow efficiency.',
    icon: Clock,
    color: 'text-cyan-400',
    border: 'border-cyan-500/30'
  },
  {
    target: 28,
    unit: '%',
    label: 'Average Cloud Cost Reduction',
    description: 'FinOps optimization & intelligent multi-cloud resource scaling.',
    icon: TrendingDown,
    color: 'text-purple-400',
    border: 'border-purple-500/30'
  },
  {
    target: 500,
    unit: '+',
    label: 'Enterprise Clients Served',
    description: 'Global organization partnerships across Fortune 500 & scale-ups.',
    icon: Users,
    color: 'text-blue-400',
    border: 'border-blue-500/30'
  },
  {
    target: 20,
    unit: '%',
    label: 'Revenue Reinvested in R&D',
    description: 'Continuous investment in proprietary AI engines like iQua.ai & Helix AI.',
    icon: Sparkles,
    color: 'text-emerald-400',
    border: 'border-emerald-500/30'
  }
];

function StatCard({ stat }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef(null);
  const Icon = stat.icon;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = stat.target;
          const duration = 1800; // ms
          const frameDuration = 1000 / 60;
          const totalFrames = Math.round(duration / frameDuration);
          let frame = 0;

          const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            // Ease out quad
            const currentCount = Math.round(end * (1 - Math.pow(1 - progress, 2)));

            setCount(currentCount);

            if (frame === totalFrames) {
              clearInterval(counter);
              setCount(end);
            }
          }, frameDuration);
        }
      },
      { threshold: 0.25 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, stat.target]);

  return (
    <div
      ref={cardRef}
      className={`glass-card p-6 sm:p-8 rounded-2xl border ${stat.border} text-center flex flex-col items-center justify-between enterprise-card-hover shadow-xl relative overflow-hidden group`}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Circular Icon Badge */}
      <div className="w-14 h-14 rounded-full bg-slate-900/90 border border-slate-700/80 flex items-center justify-center mb-5 text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-md">
        <Icon className="w-6 h-6" />
      </div>

      {/* Count-Up Metric Value */}
      <div className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${stat.color} mb-2`}>
        {count}{stat.unit}
      </div>

      {/* Label & Description */}
      <div className="text-sm font-bold text-white mb-2">
        {stat.label}
      </div>
      <div className="text-xs text-slate-400 leading-relaxed max-w-xs">
        {stat.description}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-[#070b14] relative border-y border-slate-800/80" id="stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14 reveal-on-scroll">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3">
            Proven Enterprise Impact
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Measurable Scale &amp; Results
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Accelerating digital agility, reducing operational costs, and delivering AI-first enterprise leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {statsList.map((stat, idx) => (
            <StatCard key={idx} stat={stat} />
          ))}
        </div>

      </div>
    </section>
  );
}
