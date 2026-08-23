import React, { useState } from 'react';
import { 
  Send, 
  MessageSquare, 
  Sparkles, 
  Copy, 
  Check, 
  GraduationCap, 
  ExternalLink
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleCopyLinkedIn = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.socialLinks.linkedin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 relative bg-gradient-to-b from-[#080c14] to-[#05080e]">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Connect <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">With Me</span>
          </h2>
          <p className="text-slate-300 font-medium mt-3 text-base sm:text-lg max-w-xl">
            "{PERSONAL_INFO.ctaText}"
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Social Profiles & Academic Details */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* LinkedIn Card */}
            <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 glass-panel-hover relative overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <LinkedinIcon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-950/50 border border-blue-500/30 text-blue-300">
                  Primary Professional Profile
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">LinkedIn Network</h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Connect with Prachi to discuss machine learning, collaborative projects, or student opportunities.
              </p>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0077b5] hover:bg-[#006097] text-white text-xs font-semibold transition-all shadow-md"
                >
                  <span>Open LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={handleCopyLinkedIn}
                  title="Copy LinkedIn URL"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-3 text-[11px] font-mono text-slate-500 truncate">
                Placeholder: <code className="text-cyan-400">{PERSONAL_INFO.socialLinks.linkedin}</code>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
                  Code Repositories
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">GitHub Portfolio</h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Explore repository commits, Python data scripts, and project source code.
              </p>

              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-white text-xs font-semibold transition-all"
              >
                <span>View GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="mt-3 text-[11px] font-mono text-slate-500 truncate">
                Placeholder: <code className="text-purple-400">{PERSONAL_INFO.socialLinks.github}</code>
              </div>
            </div>

            {/* University & Location Info */}
            <div className="glass-panel p-4 rounded-xl border border-white/5 text-xs text-slate-400 space-y-1.5 font-mono">
              <div className="flex items-center gap-2 text-slate-300">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <span>GLA University, Mathura</span>
              </div>
              <div className="text-slate-500 pl-6">
                B.Tech Computer Science (AI & ML)
              </div>
            </div>

          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative">
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Have a question, feedback on the project, or want to discuss AI? Feel free to reach out directly.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-2 animate-in fade-in duration-300">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-semibold text-emerald-300">Thank you for reaching out!</h4>
                  <p className="text-xs text-slate-400">
                    Your message has been recorded. Please also feel free to connect via LinkedIn.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message / Inquiry
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note, feedback, or collaboration idea here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
