import React from 'react';
import Hero from '../../components/Hero/Hero';
import OverviewSection from '../../components/OverviewSection/OverviewSection';

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <OverviewSection />
    </div>
  );
}
