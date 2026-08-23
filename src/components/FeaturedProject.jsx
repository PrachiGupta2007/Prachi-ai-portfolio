import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  BarChart3, 
  ArrowUpRight
} from 'lucide-react';
import { GithubIcon } from './Icons';
import DashboardMockup from './DashboardMockup';
import { FEATURED_PROJECT } from '../data/portfolioData';

export default function FeaturedProject() {
  return (
    <section id="project" className="py-20 relative bg-[#080c14]">
      
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>FEATURED SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Primary Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">Highlight</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
            A real-world project applying data manipulation, statistical insights, and visualization techniques.
          </p>
        </div>

        {/* Project Card Container */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-cyan-500/20 shadow-2xl relative overflow-hidden">
          
          {/* Subtle top-right accent */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 text-xs font-mono mb-3 border border-slate-700">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>Interactive Analytics Engine</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {FEATURED_PROJECT.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400/90 mt-1">
                  {FEATURED_PROJECT.tagline}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {FEATURED_PROJECT.description}
              </p>

              {/* Key Features Bullet List */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                  Key Capabilities
                </div>
                {FEATURED_PROJECT.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Badges */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2.5">
                  Technologies Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {FEATURED_PROJECT.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-700 text-xs font-medium text-cyan-300 hover:border-cyan-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={FEATURED_PROJECT.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={FEATURED_PROJECT.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 font-medium text-sm transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-slate-300" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="text-[11px] font-mono text-slate-500">
                * Links are easily configured in <code className="text-slate-400 bg-slate-900 px-1 py-0.5 rounded">src/data/portfolioData.js</code>
              </div>

            </div>

            {/* Right Interactive Mockup Column */}
            <div className="lg:col-span-7">
              <DashboardMockup />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
