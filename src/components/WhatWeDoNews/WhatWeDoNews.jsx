import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Server, ArrowRight } from 'lucide-react';
import { newsData } from '../../data/news';

export default function WhatWeDoNews() {
  return (
    <section className="bg-[#070b14] py-10 relative z-20" id="what-we-do-news">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: What We Do */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What We Do
              </h2>
              <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
                Two powerful verticals. One trusted partner.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Vertical 1: AI & Intelligent Automation */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xl flex flex-col justify-between space-y-6 hover:shadow-2xl transition-all group">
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

              {/* Vertical 2: Enterprise IT Services */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xl flex flex-col justify-between space-y-6 hover:shadow-2xl transition-all group">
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
          <div className="lg:col-span-5 space-y-4">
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
                  className="bg-white rounded-[20px] p-3.5 border border-slate-100 shadow-md flex items-center space-x-4 hover:shadow-xl hover:border-indigo-100 transition-all group block"
                >
                  <div className="w-24 sm:w-28 h-20 sm:h-22 rounded-xl overflow-hidden bg-slate-900 shrink-0">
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
      </div>
    </section>
  );
}
