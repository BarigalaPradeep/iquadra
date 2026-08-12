import React from 'react';
import { clientsData } from '../../data/clients';
import './TrustedCompanies.css';

export default function TrustedCompanies() {
  // Duplicate for seamless infinite marquee loop
  const marqueeClients = [...clientsData, ...clientsData, ...clientsData];

  return (
    <section className="py-14 bg-[#090d16] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Trusted by Fortune 500 Enterprise Partners &amp; Cloud Leaders
        </p>
      </div>

      <div className="marquee-container w-full">
        <div className="animate-marquee flex items-center space-x-12">
          {marqueeClients.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-slate-900/50 border border-slate-800/80 opacity-75 hover:opacity-100 hover:border-cyan-500/40 transition-all shrink-0 cursor-pointer"
            >
              <img
                src={client.logo}
                alt={`${client.name} Logo`}
                className="h-7 w-auto max-w-[130px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
