import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, User, ArrowRight } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 nav-header-light py-3.5">
      {/* Full width container spanning screen edge to edge */}
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 shrink-0">
            <img 
              src="/images/logo/iquadra-logo.svg" 
              alt="iQuadra - AI. Anywhere. Everywhere." 
              className="h-10 w-auto"
            />
          </Link>

          {/* Center Navigation Links - Single line fitting with whitespace-nowrap */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-7 shrink-0">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <div key={link.name} className="relative nav-item-dropdown">
                  {link.submenu ? (
                    <div className="flex items-center">
                      <Link
                        to={link.path}
                        className={`nav-link-item text-xs xl:text-sm font-semibold flex items-center space-x-1 py-1 whitespace-nowrap ${
                          isActive 
                            ? 'nav-link-active' 
                            : 'text-slate-700 hover:text-indigo-600'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500 stroke-[2.5] shrink-0" />
                      </Link>

                      {/* Dropdown Menu */}
                      <div className="dropdown-menu-light w-72 p-3">
                        <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider px-3 py-1 mb-1">
                          {link.name} Overview
                        </div>
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="block px-3 py-2 text-xs font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className={`nav-link-item text-xs xl:text-sm font-semibold py-1 whitespace-nowrap ${
                        isActive 
                          ? 'nav-link-active' 
                          : 'text-slate-700 hover:text-indigo-600'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-2.5 xl:space-x-3 shrink-0">
            {/* Employee Login Outline Button */}
            <Link
              to="/employee-login"
              className="flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-all shadow-sm whitespace-nowrap"
            >
              <User className="w-4 h-4 text-slate-600 shrink-0" />
              <span>Employee Login</span>
            </Link>

            {/* Talk to Our AI Team Gradient CTA */}
            <Link
              to="/contact"
              className="flex items-center space-x-2 px-4 xl:px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-lg shadow-md shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Talk to Our AI Team</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <Link
              to="/employee-login"
              className="p-2 text-slate-700 hover:text-indigo-600 border border-slate-200 rounded-lg bg-white"
              title="Employee Login"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-indigo-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 mt-3 shadow-xl animate-in">
          {navLinks.map((link) => (
            <div key={link.name}>
              <Link
                to={link.path}
                className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                  location.pathname === link.path
                    ? 'text-indigo-600 bg-indigo-50 font-bold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>

              {link.submenu && (
                <div className="pl-4 space-y-1 my-1 border-l-2 border-indigo-100">
                  {link.submenu.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      className="block px-3 py-1.5 text-xs text-slate-600 hover:text-indigo-600"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <Link
              to="/contact"
              className="w-full text-center py-3 font-bold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-md"
            >
              Talk to Our AI Team &rarr;
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
