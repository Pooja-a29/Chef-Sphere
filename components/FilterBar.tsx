import React from 'react';
import { SearchFilters } from '../frontend/types';

interface FilterBarProps {
  filters: SearchFilters;
  onChange: (newFilters: SearchFilters) => void;
  onSearch: () => void;
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onChange, onSearch, viewMode, onViewModeChange }) => {
  return (
    <div className="space-y-12 mb-32 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Advanced Neural Search */}
        <div className="flex-1 glass-panel p-3 rounded-[3rem] flex items-center group border-white/10 hover:border-indigo-500/40 transition-all duration-700 shadow-2xl">
          <div className="relative flex-1">
            <div className="absolute left-10 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-indigo-600/10 rounded-xl group-focus-within:bg-indigo-600 transition-colors duration-500">
              <svg className="w-4 h-4 text-indigo-400 group-focus-within:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" />
              </svg>
            </div>
            <input 
              type="text" 
              name="title" 
              value={filters.title || ''} 
              onChange={(e) => onChange({...filters, title: e.target.value})} 
              placeholder="Query neural culinary archive..." 
              className="w-full pl-24 pr-12 py-8 bg-transparent text-xl font-bold text-white outline-none placeholder:text-slate-700 tracking-tight" 
            />
          </div>
        </div>

        {/* View Mode Interface */}
        <div className="flex bg-slate-900/60 p-3 rounded-[3rem] border border-white/10 shadow-2xl h-fit self-center">
          <button 
            onClick={() => onViewModeChange('grid')} 
            className={`px-12 py-6 rounded-[2.2rem] transition-all duration-700 flex items-center space-x-3 ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/40 scale-105' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" /></svg>
            <span className="text-[11px] font-black uppercase tracking-widest">Grid View</span>
          </button>
          <button 
            onClick={() => onViewModeChange('table')} 
            className={`px-12 py-6 rounded-[2.2rem] transition-all duration-700 flex items-center space-x-3 ${viewMode === 'table' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/40 scale-105' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
            <span className="text-[11px] font-black uppercase tracking-widest">Technical List</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center space-x-4 bg-slate-900/40 px-8 py-5 rounded-[2rem] border border-white/5">
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em]">Tuning Protocols</span>
          <div className="w-px h-6 bg-white/10"></div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => onChange({...filters, rating: filters.rating === '>=4.5' ? '' : '>=4.5'})} 
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 border ${filters.rating === '>=4.5' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-lg shadow-cyan-500/20' : 'bg-slate-950/40 text-slate-500 border-white/5 hover:border-white/20'}`}
            >
              Elite Class
            </button>
            
            <button 
              onClick={() => onChange({...filters, total_time: filters.total_time === '<=30' ? '' : '<=30'})} 
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 border ${filters.total_time === '<=30' ? 'bg-purple-500/20 border-purple-500 text-purple-300 shadow-lg shadow-purple-500/20' : 'bg-slate-950/40 text-slate-500 border-white/5 hover:border-white/20'}`}
            >
              Low Latency
            </button>
            
            <button 
              onClick={() => onChange({...filters, calories: filters.calories === '<=400' ? '' : '<=400'})} 
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 border ${filters.calories === '<=400' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-lg shadow-indigo-500/20' : 'bg-slate-950/40 text-slate-500 border-white/5 hover:border-white/20'}`}
            >
              Lean Density
            </button>
          </div>
        </div>

        <div className="flex-1"></div>
        
        <button 
          onClick={onSearch} 
          className="px-20 py-8 bg-indigo-600 text-white text-[12px] font-black uppercase tracking-[0.4em] rounded-[2.5rem] btn-premium shadow-2xl ring-4 ring-indigo-500/10 hover:ring-indigo-500/30"
        >
          Initialize Protocol
        </button>
      </div>
    </div>
  );
};

export default FilterBar;