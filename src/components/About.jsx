import React from 'react';
import { GraduationCap, Code, Compass, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 relative bg-[#080c14]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Background & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Ambition</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
            A glimpse into what I study, build, and aspire to achieve in Artificial Intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Natural Personal Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-semibold text-slate-100 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                Building a Solid AI & Software Foundation
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Computer Science & Engineering undergraduate specializing in <strong className="text-cyan-300 font-medium">Artificial Intelligence & Machine Learning</strong> at <strong className="text-white font-medium">GLA University, Mathura</strong>.
                </p>
                <p>
                  My focus is on understanding the core mathematics, data workflows, and programming logic behind machine learning. Rather than treating ML models as black boxes, I believe in writing code, visualizing data distributions, and learning through continuous practice.
                </p>
                <p>
                  I enjoy developing analytical tools and dashboards that turn raw data tables into clear visual insights. My goal is to continually build practical projects that bridge software engineering and intelligent data models.
                </p>
              </div>

              {/* Key Highlights Pill Row */}
              <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>GLA University, Mathura (B.Tech)</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Specialization in AI & ML</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Hands-on Project Focused</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Aspiring AI Engineer</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Focus Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            <div className="glass-panel p-5 rounded-2xl border border-white/10 glass-panel-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">Academic Education</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    B.Tech CSE (AI & ML) at GLA University, Mathura. Coursework covering DSA, Python, Java, OOPs, Database Management, and Machine Learning.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/10 glass-panel-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">Hands-on Philosophy</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Learning by building. Translating theoretical concepts into code, cleaning datasets with Pandas, and designing insightful visualizations.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/10 glass-panel-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">Engineering Vision</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Working toward becoming an AI Engineer capable of building reliable, intelligent, and scalable data-driven systems.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
