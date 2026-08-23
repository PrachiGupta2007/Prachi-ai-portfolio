import React from 'react';
import { 
  Code2, 
  Coffee, 
  Database, 
  Table2, 
  Binary, 
  Cpu, 
  Brain, 
  LineChart, 
  BarChart3, 
  PieChart, 
  Sparkles, 
  FileCode, 
  Palette, 
  FileJson, 
  Server, 
  GitBranch, 
  BookOpen, 
  Cloud,
  Layers
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { SKILL_CATEGORIES, SKILL_STATUS_COLORS } from '../data/portfolioData';

// Icon mapping helper
const ICON_MAP = {
  Code2,
  Coffee,
  Database,
  Table2,
  Binary,
  Cpu,
  Brain,
  LineChart,
  BarChart3,
  PieChart,
  Sparkles,
  FileCode,
  Palette,
  FileJson,
  Server,
  GitBranch,
  Github: GithubIcon,
  BookOpen,
  Cloud
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative bg-gradient-to-b from-[#080c14] via-[#0b101c] to-[#080c14]">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Current Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Technologies</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            Technologies and concepts I am currently learning, building with, and applying in academic coursework and practical projects.
          </p>

          {/* Authentic Status Legend */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 p-2.5 rounded-2xl glass-panel text-xs border border-white/10">
            <span className="text-slate-400 font-mono pr-2 border-r border-slate-700 hidden sm:inline">Proficiency Focus:</span>
            {Object.entries(SKILL_STATUS_COLORS).map(([status, style]) => (
              <span
                key={status}
                className={`px-2.5 py-1 rounded-full border text-[11px] font-medium ${style}`}
              >
                {status}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.title}
              className={`glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover flex flex-col justify-between ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                {/* Category Title */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {category.title}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono">
                    {category.skills.length} skills
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Pills */}
                <div className="flex flex-col gap-2.5">
                  {category.skills.map((skill) => {
                    const IconComponent = ICON_MAP[skill.icon] || Sparkles;
                    const statusClass = SKILL_STATUS_COLORS[skill.status] || 'text-slate-300 bg-slate-800 border-slate-700';

                    return (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-slate-800 text-cyan-400">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-slate-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-mono border ${statusClass}`}>
                          {skill.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Continuous Learning */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 font-mono">
            * Actively expanding proficiency through coursework, hands-on lab exercises, and self-directed project implementations.
          </p>
        </div>

      </div>
    </section>
  );
}
