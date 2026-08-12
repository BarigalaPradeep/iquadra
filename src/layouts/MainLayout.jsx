import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import PreFooterSection from '../components/PreFooterSection/PreFooterSection';
import Footer from '../components/Footer/Footer';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  // Scroll to top or element hash on route change
  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Activate scroll observer
  useScrollAnimation();

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <PreFooterSection />
      <Footer />
    </div>
  );
}
