import React from 'react';
import { 
  Milestone, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Compass,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/portfolioData';

export default function LearningJourney() {
  return (
    <section id="journey" className="py-20 relative bg-gradient-to-b from-[#080c14] via-[#0a0f1d] to-[#080c14]">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>GROWTH ROADMAP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">Journey</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
            A transparent progression roadmap: actively developing core competencies toward becoming an AI Engineer.
          </p>

          {/* Direction Flow Banner */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4 p-3 rounded-2xl glass-panel border border-white/10 text-xs sm:text-sm font-medium text-slate-300">
            <span className="text-cyan-400 font-semibold">Learning</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-indigo-400 font-semibold">Building</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-purple-400 font-semibold">Improving</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Engineering
            </span>
          </div>
        </div>

        {/* Timeline Progression */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 md:ml-32 space-y-10 pl-6 sm:pl-10">
          {LEARNING_JOURNEY.map((item, idx) => {
            const isCompleted = item.status.includes('Completed');
            const isActive = item.status.includes('Active');
            const isInProgress = item.status.includes('Progress');

            return (
              <div key={item.step} className="relative group">
                
                {/* Timeline node icon */}
                <div className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center text-xs transition-all ${
                  isCompleted 
                    ? 'bg-emerald-950 border-emerald-400 text-emerald-400' 
                    : isActive 
                    ? 'bg-cyan-950 border-cyan-400 text-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]'
                    : isInProgress
                    ? 'bg-indigo-950 border-indigo-400 text-indigo-400'
                    : 'bg-slate-900 border-slate-700 text-slate-500'
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : isActive ? (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                </div>

                {/* Left Step Indicator (visible on md+) */}
                <div className="hidden md:block absolute -left-36 top-1 text-right w-24">
                  <div className="text-xs font-mono font-bold text-cyan-400">STAGE {item.step}</div>
                  <div className="text-[11px] text-slate-500 font-mono">{item.phase}</div>
                </div>

                {/* Main Content Card */}
                <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 glass-panel-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                      isCompleted 
                        ? 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30'
                        : isActive
                        ? 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30'
                        : isInProgress
                        ? 'text-indigo-400 bg-indigo-950/40 border-indigo-500/30'
                        : 'text-slate-400 bg-slate-800/40 border-slate-700/50'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
