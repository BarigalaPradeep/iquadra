import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, Sparkles, CheckCircle2, X } from 'lucide-react';

const jobs = [
  { id: 1, title: "Senior AI & LLM Systems Engineer", dept: "AI Engineering", location: "Silicon Valley, CA / Remote", type: "Full-Time", exp: "5+ Yrs" },
  { id: 2, title: "Principal Multi-Cloud Architect (AWS/Azure)", dept: "Cloud Infrastructure", location: "Dallas, TX / Hybrid", type: "Full-Time", exp: "7+ Yrs" },
  { id: 3, title: "Staff Zero-Trust Cyber Security Specialist", dept: "Cybersecurity", location: "London, UK / Hybrid", type: "Full-Time", exp: "6+ Yrs" },
  { id: 4, title: "Senior Full-Stack Engineer (React & Go)", dept: "Product Engineering", location: "Hyderabad, India / Remote", type: "Full-Time", exp: "4+ Yrs" },
  { id: 5, title: "Retail AI Solutions Product Manager", dept: "Product Management", location: "Silicon Valley, CA / Hybrid", type: "Full-Time", exp: "5+ Yrs" }
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [applicant, setApplicant] = useState({ name: '', email: '', linkedin: '' });

  const handleApply = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob(null);
      setApplicant({ name: '', email: '', linkedin: '' });
    }, 2500);
  };

  return (
    <div className="pt-32 pb-20 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Work at iQuadra
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Build the Future of <span className="gradient-text">Enterprise AI</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Join a global team of visionaries, cloud architects, and machine learning engineers pioneering autonomous systems.
          </p>
        </div>

        {/* Perks Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-800 text-center space-y-2">
            <div className="text-2xl font-bold text-cyan-400">Flexible Work</div>
            <p className="text-xs text-slate-300">Remote-first options with state-of-the-art innovation hubs globally.</p>
          </div>
          <div className="glass-card rounded-2xl p-6 border border-slate-800 text-center space-y-2">
            <div className="text-2xl font-bold text-purple-400">Competitive Equity &amp; Pay</div>
            <p className="text-xs text-slate-300">Top-tier compensation, annual bonuses, and stock options.</p>
          </div>
          <div className="glass-card rounded-2xl p-6 border border-slate-800 text-center space-y-2">
            <div className="text-2xl font-bold text-pink-400">Continuous Growth</div>
            <p className="text-xs text-slate-300">Dedicated annual learning stipend, conference access, and AI certifications.</p>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-white">Current Openings</h2>
            <span className="text-xs text-cyan-400 font-mono font-bold">{jobs.length} Positions Available</span>
          </div>

          <div className="space-y-4">
            {jobs.map(job => (
              <div
                key={job.id}
                className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-cyan-500/40 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                      {job.dept}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{job.type}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{job.title}</h3>
                  <div className="flex items-center space-x-4 text-xs text-slate-400 pt-1">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{job.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{job.exp} Experience</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedJob(job)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-md shrink-0"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Job Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in">
          <div className="glass-card w-full max-w-lg rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-2xl relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Application Submitted!</h3>
                <p className="text-sm text-slate-300">
                  Thank you for applying for <span className="text-cyan-400 font-bold">{selectedJob.title}</span>. Our HR team will review your profile shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Apply: {selectedJob.title}</h3>
                  <p className="text-xs text-cyan-400 mt-0.5">{selectedJob.dept} • {selectedJob.location}</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={applicant.name}
                    onChange={(e) => setApplicant({...applicant, name: e.target.value})}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={applicant.email}
                    onChange={(e) => setApplicant({...applicant, email: e.target.value})}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn Profile or Portfolio URL</label>
                  <input
                    type="url"
                    required
                    value={applicant.linkedin}
                    onChange={(e) => setApplicant({...applicant, linkedin: e.target.value})}
                    placeholder="https://linkedin.com/in/janedoe"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg mt-4"
                >
                  Submit Application
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
