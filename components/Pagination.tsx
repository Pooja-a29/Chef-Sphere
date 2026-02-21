import React from 'react';

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ page, limit, total, onPageChange, onLimitChange }) => {
  const totalPages = Math.ceil(total / limit);
  
  // As per PDF requirement: Results per page customizable starting from 15 to 50
  const limitOptions = [15, 25, 50];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between py-10 gap-10">
      <div className="flex items-center space-x-6">
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Network Density:</span>
        <select 
          value={limit} 
          onChange={(e) => onLimitChange(Number(e.target.value))} 
          className="bg-slate-900 border border-white/10 text-white text-xs font-bold rounded-xl px-6 py-4 outline-none focus:border-indigo-600 transition-all appearance-none cursor-pointer hover:bg-slate-800 shadow-xl"
        >
          {limitOptions.map(v => <option key={v} value={v}>{v} Nodes / Page</option>)}
        </select>
      </div>
      
      <div className="flex items-center space-x-3">
        <button 
          onClick={() => onPageChange(page - 1)} 
          disabled={page === 1} 
          className="w-16 h-16 glass-panel border border-white/10 rounded-2xl flex items-center justify-center text-white disabled:opacity-20 hover:bg-indigo-600 transition-all btn-premium"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="3"/></svg>
        </button>
        
        <div className="flex items-center space-x-2">
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
            <button 
              key={p} 
              onClick={() => onPageChange(p)} 
              className={`w-16 h-16 rounded-2xl text-[12px] font-black transition-all duration-500 ${p === page ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/50 scale-110' : 'glass-panel text-slate-500 hover:text-white'}`}
            >
              {p}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => onPageChange(page + 1)} 
          disabled={page === totalPages || totalPages === 0} 
          className="w-16 h-16 glass-panel border border-white/10 rounded-2xl flex items-center justify-center text-white disabled:opacity-20 hover:bg-indigo-600 transition-all btn-premium"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="3"/></svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;