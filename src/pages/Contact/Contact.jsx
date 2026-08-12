import React, { useState } from 'react';
import { COMPANY_INFO } from '../../utils/constants';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'AI Products',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'AI Products', message: '' });
    }, 4000);
  };

  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Contact &amp; Architecture Advisory
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Let's Engineer Your <span className="gradient-text">Next Big Transformation</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Have questions about our AI suite, cloud infrastructure engineering, or enterprise pricing? Reach out to our technical leadership team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-slate-800 space-y-6 shadow-2xl">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
              <div className="p-3 bg-cyan-950 rounded-xl text-cyan-400 border border-cyan-500/30">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Send Us a Direct Message</h2>
                <p className="text-xs text-slate-400">Guaranteed response within 24 hours under our enterprise SLA.</p>
              </div>
            </div>

            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Message Successfully Sent!</h3>
                <p className="text-sm text-slate-300">
                  Thank you for reaching out, <span className="text-cyan-400 font-bold">{formData.name}</span>. An iQuadra Senior Solutions Architect will connect with you via email ({formData.email}) shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Corporate Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Inquiry Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                    >
                      <option value="AI Products">Iqua AI / Product Suite Demo</option>
                      <option value="Cloud Services">Cloud Computing &amp; Migration</option>
                      <option value="Zero Trust Security">Cyber Security Audit</option>
                      <option value="Retail AI">Retail AI &amp; POS Automation</option>
                      <option value="Careers">Careers &amp; Recruitment</option>
                      <option value="General">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Project Overview / Requirements</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your technical goals, timeline, or current infrastructure..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Engineering Team</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-3 text-cyan-400 font-bold text-sm">
                <MapPin className="w-5 h-5" />
                <span>Global Headquarters</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {COMPANY_INFO.address}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-3 text-purple-400 font-bold text-sm">
                <Phone className="w-5 h-5" />
                <span>Phone &amp; Sales Line</span>
              </div>
              <p className="text-xs text-slate-300 font-mono">
                {COMPANY_INFO.phone}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-3 text-pink-400 font-bold text-sm">
                <Mail className="w-5 h-5" />
                <span>Email Inquiries</span>
              </div>
              <p className="text-xs text-slate-300 font-mono">
                Sales: {COMPANY_INFO.salesEmail}<br />
                General: {COMPANY_INFO.email}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center space-x-3 text-xs text-slate-400">
              <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>NOC &amp; Threat Defense Center operates 24/7/365 worldwide for active SLA enterprise partners.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
