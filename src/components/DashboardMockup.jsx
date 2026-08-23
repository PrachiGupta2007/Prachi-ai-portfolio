import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  BarChart2, 
  PieChart as PieIcon, 
  Filter, 
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState('revenue');
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Simulated sales data for the interactive preview
  const monthlyData = [
    { month: 'Jan', sales: 42, profit: 14, height: '45%' },
    { month: 'Feb', sales: 58, profit: 19, height: '60%' },
    { month: 'Mar', sales: 65, profit: 22, height: '70%' },
    { month: 'Apr', sales: 51, profit: 16, height: '55%' },
    { month: 'May', sales: 78, profit: 28, height: '82%' },
    { month: 'Jun', sales: 92, profit: 34, height: '95%' },
    { month: 'Jul', sales: 86, profit: 30, height: '88%' },
  ];

  const categoryData = [
    { name: 'Electronics', share: 44, amount: '$65.3K', color: 'bg-cyan-400', textColor: 'text-cyan-400' },
    { name: 'Apparel', share: 28, amount: '$41.6K', color: 'bg-indigo-500', textColor: 'text-indigo-400' },
    { name: 'Home & Living', share: 18, amount: '$26.7K', color: 'bg-purple-500', textColor: 'text-purple-400' },
    { name: 'Accessories', share: 10, amount: '$14.9K', color: 'bg-emerald-400', textColor: 'text-emerald-400' },
  ];

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-cyan-500/30 bg-[#0c121e] shadow-2xl shadow-cyan-950/40">
      
      {/* Mockup Window Header */}
      <div className="bg-[#080d16] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-xs font-mono text-slate-400 ml-2 border-l border-slate-700 pl-3 hidden sm:inline">
            sales_analytics_dashboard.py • Pandas & Python Engine
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Insights
          </span>
        </div>
      </div>

      {/* Main Dashboard Preview Content */}
      <div className="p-4 sm:p-6 space-y-5">
        
        {/* Filter / Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <div className="text-xs text-slate-400">Executive Summary</div>
            <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              Performance Metrics & Sales Analysis
            </h4>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeTab === 'revenue'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Monthly Trends
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeTab === 'categories'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Category Split
            </button>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Total Revenue</span>
              <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold text-white">$148,520</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-0.5 mt-1 font-mono">
              <ArrowUpRight className="w-3 h-3" /> +18.4% YoY
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Orders Placed</span>
              <ShoppingBag className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold text-white">1,420</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-0.5 mt-1 font-mono">
              <ArrowUpRight className="w-3 h-3" /> +12.1% MoM
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Avg Order Value</span>
              <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold text-white">$104.60</div>
            <div className="text-[11px] text-cyan-400 flex items-center gap-0.5 mt-1 font-mono">
              <span>High Retention</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Profit Margin</span>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold text-white">28.5%</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-0.5 mt-1 font-mono">
              <ArrowUpRight className="w-3 h-3" /> +3.2%
            </div>
          </div>
        </div>

        {/* Visual Chart Area */}
        {activeTab === 'revenue' ? (
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-cyan-400" />
                <span>Monthly Sales Volume ($ in thousands)</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" /> Sales
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" /> Profit
                </span>
              </div>
            </div>

            {/* Custom Bar Visualization */}
            <div className="h-44 flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-800">
              {monthlyData.map((item) => (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    {/* Sales Bar */}
                    <div 
                      style={{ height: item.height }}
                      className="w-full max-w-[28px] rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-400 opacity-80 group-hover:opacity-100 transition-all relative flex justify-center"
                    >
                      <span className="absolute -top-7 text-[10px] font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700 text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        ${item.sales}k
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 group-hover:text-cyan-300 transition-colors">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Category Distribution View */
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-purple-400" />
                <span>Revenue Breakdown by Product Line</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">Total: 4 Categories</span>
            </div>

            <div className="space-y-2.5 pt-1">
              {categoryData.map((cat) => (
                <div key={cat.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">{cat.name}</span>
                    <span className={`font-mono ${cat.textColor}`}>
                      {cat.amount} ({cat.share}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${cat.color}`}
                      style={{ width: `${cat.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Data Pipeline Code Snippet Footer */}
        <div className="p-3 rounded-xl bg-black/40 border border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400"># Transformation:</span>
            <code className="text-slate-300">df.groupby(['Category']).agg(&#123;'Revenue': 'sum'&#125;)</code>
          </div>
          <div className="text-slate-500 text-[11px]">
            Pandas • Matplotlib/Seaborn Engine
          </div>
        </div>

      </div>

    </div>
  );
}
