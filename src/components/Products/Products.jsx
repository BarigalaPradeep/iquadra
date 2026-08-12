import React, { useState } from 'react';
import { productsData } from '../../data/products';
import ProductCard from './ProductCard';
import { Sparkles, X, CheckCircle } from 'lucide-react';
import './Products.css';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalProduct, setModalProduct] = useState(null);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });

  const filteredProducts = selectedCategory === 'all'
    ? productsData
    : productsData.filter(p => p.id === selectedCategory);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setDemoSubmitted(true);
    setTimeout(() => {
      setDemoSubmitted(false);
      setModalProduct(null);
      setFormData({ name: '', email: '', company: '' });
    }, 2500);
  };

  return (
    <section className="py-24 bg-[#090d16] relative overflow-hidden" id="ai-products-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Proprietary AI Suite
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Autonomous Enterprise AI Products
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Purpose-built neural products designed to modernize operations, secure zero-trust perimeters, and deliver instant business intelligence.
          </p>
        </div>

        {/* Product Selector Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                : 'glass-card text-slate-300 hover:text-white border border-slate-800'
            }`}
          >
            All AI Products
          </button>
          {productsData.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedCategory(p.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === p.id
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                  : 'glass-card text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Product Cards Stack */}
        <div className="space-y-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onDemoClick={(prod) => setModalProduct(prod)}
            />
          ))}
        </div>

      </div>

      {/* Demo Request Modal */}
      {modalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in">
          <div className="glass-card w-full max-w-lg rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-2xl relative">
            
            <button
              onClick={() => setModalProduct(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {demoSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Demo Request Received!</h3>
                <p className="text-sm text-slate-300">
                  An iQuadra AI Specialist will contact you within 2 business hours to arrange your customized demo for <span className="text-cyan-400 font-bold">{modalProduct.name}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-cyan-950 rounded-lg text-cyan-400 border border-cyan-500/30">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Request Demo: {modalProduct.name}</h3>
                    <p className="text-xs text-slate-400">{modalProduct.tagline}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Corporate Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    placeholder="Acme Enterprise"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25 mt-4"
                >
                  Confirm Demo Booking
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
