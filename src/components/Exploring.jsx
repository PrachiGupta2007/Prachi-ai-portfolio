import React from 'react';
import { 
  Brain, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  Code2, 
  Cpu, 
  Flame,
  ArrowRight
} from 'lucide-react';
import { CURRENTLY_EXPLORING } from '../data/portfolioData';

const EXPLORING_ICONS = {
  Brain,
  Sparkles,
  TrendingUp,
  Layers,
  Code2,
  Cpu
};

export default function Exploring() {
  return (
    <section className="py-20 relative bg-[#080c14]">
      
      {/* Glow highlight */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-400 text-xs font-mono mb-3">
            <Flame className="w-3.5 h-3.5" />
            <span>ACTIVE RESEARCH & INTERESTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Currently <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400">Exploring</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
            Concepts, domains, and practical techniques I am actively studying and experimenting with.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CURRENTLY_EXPLORING.map((item) => {
            const IconComponent = EXPLORING_ICONS[item.icon] || Sparkles;

            return (
              <div
                key={item.title}
                className="glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      Active
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-300 font-mono">
                  <span>Self-driven study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-cyan-400" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
