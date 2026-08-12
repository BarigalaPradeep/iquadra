import React from 'react';
import { Link } from 'react-router-dom';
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
  FlaskConical,
  Server,
  ArrowRight
} from 'lucide-react';
import { newsData } from '../../data/news';
import { clientsData } from '../../data/clients';
import './OverviewSection.css';

const featurePills = [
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

const statsData = [
  {
    value: "70%",
    label: "Reduction in screening time",
    icon: Send,
    bgGradient: "from-indigo-600 to-purple-600",
  },
  {
    value: "28%",
    label: "Average cloud cost reduction",
    icon: Cloud,
    bgGradient: "from-sky-400 to-blue-500",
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
    bgGradient: "from-amber-400 to-orange-500",
  },
];

export default function OverviewSection() {
  return (
    <section className="bg-[#f8fafc] text-slate-900 py-8 px-4 sm:px-6 lg:px-8 relative z-20" id="overview">
      <div className="max-w-[1400px] mx-auto space-y-5">

        {/* 1. Service Pills Bar */}
        <div className="relative z-30 -mt-12 bg-white rounded-[20px] p-4 shadow-lg border border-slate-200/80 reveal-on-scroll">
          <div className="flex items-center justify-between overflow-x-auto divide-x divide-slate-100 scrollbar-none">
          {featurePills.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center px-4 sm:px-5 py-1 shrink-0 cursor-pointer text-center group transition-all"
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

        {/* 2. Stats Bar */}
        <div className="bg-white rounded-[20px] p-5 sm:p-6 shadow-sm border border-slate-200/80 reveal-zoom delay-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-slate-100">
            {statsData.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex items-center space-x-4 px-4 sm:px-6 py-1 hover-lift">
                  <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br ${stat.bgGradient} flex items-center justify-center text-white shadow-md shrink-0`}>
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

        {/* 3. Combined What We Do & Latest from iQuadra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left Column: What We Do */}
          <div className="lg:col-span-7 space-y-3 reveal-left delay-200">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What We Do
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                Two powerful verticals. One trusted partner.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Card 1: AI & Intelligent Automation */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-all group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                    <Brain className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    AI &amp; Intelligent Automation
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    We design and deliver AI platforms, agentic workflows, Retail AI, and our proprietary products — iQua.ai and Helix AI — for enterprise organizations ready to operationalize AI at scale.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    to="/ai-products"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    <span>Explore AI Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2: Enterprise IT Services */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-all group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                    <Server className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Enterprise IT Services
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    From Full Stack Java and Python to Oracle Cloud ERP, DevOps, Data Engineering, Quality Engineering, and SAFe Agile — iQuadra's IT services keep your enterprise moving.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    to="/it-services"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>Explore IT Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Latest from iQuadra */}
          <div className="lg:col-span-5 space-y-3 reveal-right delay-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Latest from iQuadra
              </h2>
              <Link
                to="/about"
                className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                <span>View All News</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {newsData.map((news) => (
                <a
                  key={news.id}
                  href={news.link}
                  className="bg-white rounded-[20px] p-3.5 border border-slate-200/80 shadow-sm flex items-center space-x-4 hover:shadow-md transition-all group block hover-lift"
                >
                  <div className="w-24 sm:w-28 h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-slate-100">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center space-x-1.5 text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider">
                      <span>{news.category}</span>
                      <span className="text-indigo-400">★</span>
                      <span className="text-slate-400 font-semibold">Featured</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                      {news.title}
                    </h4>
                    <div className="text-[11px] font-medium text-slate-400">
                      {news.date}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* 4. Trusted by Leading Enterprises Worldwide */}
        <div className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-200/80 text-center space-y-4 reveal-on-scroll delay-300">
          <p className="text-xs font-extrabold text-slate-800 tracking-wide">
            Trusted by leading enterprises worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 pt-1">
            {clientsData.map((client, idx) => (
              <div key={idx} className="flex items-center justify-center h-9 transition-all hover:scale-110 opacity-95 cursor-pointer">
                <img
                  src={client.logo}
                  alt={`${client.name} Logo`}
                  className="h-7 sm:h-8 w-auto max-w-[150px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
