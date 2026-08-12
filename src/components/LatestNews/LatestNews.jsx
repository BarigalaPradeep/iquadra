import React from 'react';
import { newsData } from '../../data/news';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import './LatestNews.css';

export default function LatestNews() {
  return (
    <section className="py-24 bg-[#090d16] relative border-b border-slate-800/80" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal-on-scroll">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs font-bold text-purple-400 uppercase tracking-widest mb-3">
              Press &amp; Enterprise Insights
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Latest from iQuadra
            </h2>
          </div>

          <a
            href="/about"
            className="inline-flex items-center space-x-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors group"
          >
            <span>View All News</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsData.map((news) => (
            <article
              key={news.id}
              className="glass-card rounded-2xl overflow-hidden border border-slate-800 enterprise-card-hover flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail Image with Zoom on Hover */}
                <div className="news-card-img-wrapper h-52 w-full bg-slate-900 relative overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-md text-[11px] font-bold text-cyan-300 border border-slate-700/80 uppercase tracking-wider">
                    {news.category}
                  </div>
                  {news.featured && (
                    <div className="absolute top-3 right-3 bg-purple-600/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-extrabold text-white uppercase tracking-wider">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-slate-400 space-x-4">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{news.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{news.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                    {news.title}
                  </h3>

                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                    {news.excerpt}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-800/60">
                <a
                  href={news.link}
                  className="inline-flex items-center text-xs font-bold text-cyan-400 hover:text-cyan-300 space-x-1.5 group/btn"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
