import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Linkedin, Twitter, Youtube, Instagram, Send } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="bg-[#050811] text-slate-400 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Left Column: Brand Info */}
          <div className="lg:col-span-3 space-y-4 lg:pr-6 lg:border-r border-slate-800/60">
            <Link to="/" className="inline-block">
              <img
                src="/images/logo/iquadra-white-logo.svg"
                alt="iQuadra - AI. ANYWHERE. EVERYWHERE."
                className="h-11 w-auto"
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              An AI-first technology company and IT services firm helping enterprises modernize through intelligent systems and expert delivery teams.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-300 pt-1">
              <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Atlanta, GA, USA</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-2.5 pt-2">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Middle 4 Link Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
            
            {/* Column 1: AI Products */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Products</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/ai-products#iqua-ai" className="footer-link hover:text-purple-400 transition-colors">iQua.ai</Link></li>
                <li><Link to="/ai-products#helix-ai" className="footer-link hover:text-purple-400 transition-colors">Helix AI</Link></li>
                <li><Link to="/ai-products#secex" className="footer-link hover:text-purple-400 transition-colors">SecEx</Link></li>
                <li><Link to="/ai-products#regex" className="footer-link hover:text-purple-400 transition-colors">RegEx</Link></li>
                <li><Link to="/retail-ai" className="footer-link hover:text-purple-400 transition-colors">Retail AI</Link></li>
              </ul>
            </div>

            {/* Column 2: IT Services */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">IT Services</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">Full Stack Java</Link></li>
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">Python &amp; Data Sciences</Link></li>
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">Oracle Cloud ERP</Link></li>
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">DevOps</Link></li>
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">Quality Engineering</Link></li>
                <li><Link to="/it-services" className="footer-link hover:text-purple-400 transition-colors">SAFe Agile</Link></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">About iQuadra</Link></li>
                <li><Link to="/careers" className="footer-link hover:text-purple-400 transition-colors">Careers</Link></li>
                <li><Link to="/industries" className="footer-link hover:text-purple-400 transition-colors">Industries</Link></li>
                <li><Link to="/contact" className="footer-link hover:text-purple-400 transition-colors">Contact</Link></li>
                <li><Link to="/employee-login" className="footer-link hover:text-purple-400 transition-colors">Employee Portal</Link></li>
              </ul>
            </div>

            {/* Column 4: Resources */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">News &amp; Announcements</Link></li>
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">Blog</Link></li>
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">Case Studies</Link></li>
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">Whitepapers</Link></li>
                <li><Link to="/about" className="footer-link hover:text-purple-400 transition-colors">Events</Link></li>
              </ul>
            </div>

          </div>

          {/* Right Column: Stay Connected Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Stay Connected</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Subscribe to our updates and insights.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2 pt-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl text-white shadow-md shadow-purple-500/20 transition-all shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} iQuadra, Inc. All rights reserved.
          </div>
          <div className="flex items-center space-x-4 sm:space-x-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <span className="text-slate-800">|</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Use</a>
            <span className="text-slate-800">|</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
