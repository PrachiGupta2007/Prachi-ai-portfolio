import React from 'react';
import { ArrowRight, MessageSquare, Sparkles, Brain, Cpu, Database, ChevronDown } from 'lucide-react';
import NeuralCanvas from './NeuralCanvas';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Background Neural Node Canvas */}
      <NeuralCanvas />

      {/* Ambient Lighting / Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Academic Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-slate-300 text-xs font-mono mb-8 border border-white/10 shadow-sm animate-pulse-slow">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>GLA University, Mathura</span>
          <span className="text-slate-600">•</span>
          <span className="text-cyan-400 font-semibold">AI & Machine Learning</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
          Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">{PERSONAL_INFO.name}.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl font-semibold text-slate-200 mb-6 max-w-3xl tracking-tight">
          {PERSONAL_INFO.role}
        </p>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg text-slate-400 mb-10 max-w-2xl leading-relaxed">
          {PERSONAL_INFO.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a
            href="#project"
            className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>View My Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-white/10 hover:border-slate-600 font-medium text-sm transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>Connect With Me</span>
          </a>
        </div>

        {/* Developer Snapshot Mini-Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-2xl">
          <div className="glass-panel p-3.5 rounded-xl text-left border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Brain className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Focus Area</div>
              <div className="text-sm font-semibold text-slate-200">Machine Learning</div>
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-xl text-left border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Core Domain</div>
              <div className="text-sm font-semibold text-slate-200">Data Analytics</div>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 glass-panel p-3.5 rounded-xl text-left border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Learning Method</div>
              <div className="text-sm font-semibold text-slate-200">Project-Based</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="mt-12 text-slate-500 hover:text-slate-300 transition-colors flex flex-col items-center gap-1 text-xs font-mono"
          aria-label="Scroll to About section"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>

      </div>
    </section>
  );
}
