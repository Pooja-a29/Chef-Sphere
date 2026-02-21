
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Recipe, SearchFilters } from './frontend/types';
import * as recipeService from './frontend/recipeService';
import RecipeDetailDrawer from './components/RecipeDetailDrawer';
import FilterBar from './components/FilterBar';
import RecipeCard from './components/RecipeCard';
import RecipeTable from './components/RecipeTable';
import Pagination from './components/Pagination';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'matrix'>('landing');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [paginatedData, setPaginatedData] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [pagination, setPagination] = useState({ page: 1, limit: 15, total: 0 });
  const [favorites, setFavorites] = useState<number[]>([]);
  
  // Modal States
  const [isIntelOpen, setIsIntelOpen] = useState(false);
  const [isDocOpen, setIsDocOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [user, setUser] = useState<{name: string, role: string} | null>(null);
  
  const matrixRef = useRef<HTMLDivElement>(null);

  // Initial Fetch for Hero
  useEffect(() => {
    const initData = async () => {
      const response = await recipeService.getRecipes(1, 30);
      setRecipes(response.data);
      setIsLoading(false);
    };
    initData();
  }, []);

  // Sync Matrix Data
  useEffect(() => {
    if (view === 'matrix') {
      handleSearch();
    }
  }, [view, pagination.page, pagination.limit]);

  const handleSearch = async () => {
    setIsSearching(true);
    const response = await recipeService.searchRecipes(filters, pagination.page, pagination.limit);
    setPaginatedData(response.data);
    setPagination(prev => ({ ...prev, total: response.total }));
    setIsSearching(false);
  };

  const handleLogin = () => {
    setIsAuthenticating(true);
    // Mock biometric scan delay
    setTimeout(() => {
      setIsLoggedIn(true);
      setUser({ name: 'Lead Architect', role: 'System Admin' });
      setIsAuthenticating(false);
      setIsLoginOpen(false);
    }, 2500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const scrollToNodes = () => {
    if (view !== 'matrix') {
      setView('matrix');
      setTimeout(() => matrixRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      matrixRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const rows = useMemo(() => {
    if (recipes.length === 0) return [[], [], []];
    const chunk = 10;
    return [
      recipes.slice(0, chunk),
      recipes.slice(chunk, chunk * 2),
      recipes.slice(chunk * 2, chunk * 3)
    ];
  }, [recipes]);

  const ScrollingRow = ({ items, direction }: { items: Recipe[], direction: 'left' | 'right' }) => (
    <div className="scroll-row overflow-hidden w-full py-6 group/row">
      <div className={`scroll-container ${direction === 'left' ? 'scroll-left' : 'scroll-right'}`}>
        {[...items, ...items].map((recipe, idx) => (
          <div 
            key={`${recipe.id}-${idx}`}
            onClick={() => setSelectedRecipe(recipe)}
            className="recipe-icon group relative overflow-hidden ring-1 ring-white/10 hover:ring-indigo-500/50 transition-all duration-500"
          >
            <img 
              src={(recipe as any).image || `https://loremflickr.com/400/400/food?lock=${recipe.id}`} 
              className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 group-hover:grayscale-0 grayscale-[0.3] transition-all duration-1000" 
              alt={recipe.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
               <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">{recipe.cuisine}</span>
               <h4 className="text-white font-bold text-sm leading-tight mt-1 line-clamp-2">{recipe.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col relative bg-[#020617] text-slate-200">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full"></div>
      </div>

      <header className="fixed top-0 left-0 right-0 h-24 px-12 flex items-center justify-between z-[100] glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center space-x-12">
          <div onClick={() => setView('landing')} className="flex items-center space-x-4 cursor-pointer group">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black text-white text-2xl shadow-xl shadow-indigo-600/20 group-hover:scale-110 transition-transform">C</div>
            <div>
              <span className="text-white font-black text-2xl tracking-tighter">Chef Sphere</span>
              <span className="block text-[8px] font-black text-slate-500 uppercase tracking-[0.4em]">Neural Archive v5</span>
            </div>
          </div>
        </div>

        <nav className="hidden lg:flex items-center space-x-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          <button onClick={() => setIsIntelOpen(true)} className="flex items-center space-x-2 text-indigo-400 hover:text-white transition-all group">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            <span>Project Intel</span>
          </button>
          <button onClick={scrollToNodes} className="hover:text-white transition-colors">Nodes</button>
          <button onClick={() => setIsDocOpen(true)} className="hover:text-white transition-colors">Documentation</button>
        </nav>

        <div className="flex items-center space-x-6">
          {isLoggedIn ? (
            <div className="flex items-center space-x-6">
               <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{user?.name}</span>
                  <button onClick={handleLogout} className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] hover:text-red-400 transition-colors">Sign Out</button>
               </div>
               <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center overflow-hidden">
                  <div className="w-6 h-6 rounded-full bg-indigo-500 animate-pulse"></div>
               </div>
            </div>
          ) : (
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors px-6"
            >
              Login
            </button>
          )}
          <button 
            onClick={() => setView('matrix')}
            className="px-8 py-3.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all active:scale-95"
          >
            Launch Matrix
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col pt-32 relative z-10">
        {view === 'landing' ? (
          <div className="flex-1 flex flex-col">
            <div className="max-w-4xl mx-auto text-center px-10 mb-20 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.5em] rounded-full border border-indigo-500/20 mb-8">
                Autonomous Culinary Intelligence
              </span>
              <h1 className="text-7xl sm:text-8xl font-serif text-white font-black tracking-tighter leading-[0.9] mb-8">
                Experience the <span className="shimmer-text italic">Chef Sphere.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
                Connect to the largest neural repository of recipes, refined through AI-driven insights and professional-grade matrix mapping.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => setView('matrix')}
                  className="px-14 py-6 bg-white text-slate-950 text-xs font-black uppercase tracking-widest rounded-[2rem] hover:bg-indigo-600 hover:text-white transition-all shadow-2xl active:scale-95"
                >
                  Enter Archive
                </button>
                <button onClick={() => setIsIntelOpen(true)} className="px-14 py-6 bg-slate-900 border border-white/10 text-white text-xs font-black uppercase tracking-widest rounded-[2rem] hover:bg-slate-800 transition-all active:scale-95">
                  View Project Intel
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden w-full pb-32">
              <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-[#020617] to-transparent z-20"></div>
              <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-[#020617] to-transparent z-20"></div>
              
              <div className="space-y-4 -mx-[25vw] w-[150vw]">
                {isLoading ? (
                  <div className="h-[600px] flex items-center justify-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Hydrating Nodes...</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <ScrollingRow items={rows[0]} direction="left" />
                    <ScrollingRow items={rows[1]} direction="right" />
                    <ScrollingRow items={rows[2]} direction="left" />
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div ref={matrixRef} className="max-w-7xl mx-auto w-full px-10 pb-40 animate-fade-in">
            <div className="mb-20">
              <h2 className="text-5xl font-serif font-black text-white tracking-tighter mb-4">Culinary Matrix</h2>
              <p className="text-slate-500 font-medium text-lg">Querying {pagination.total} synced neural vectors.</p>
            </div>

            <FilterBar 
              filters={filters} 
              onChange={setFilters} 
              onSearch={handleSearch} 
              viewMode={viewMode} 
              onViewModeChange={setViewMode} 
            />

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {isSearching ? (
                  Array.from({length: 6}).map((_, i) => (
                    <div key={i} className="h-96 glass-panel rounded-[3rem] animate-pulse"></div>
                  ))
                ) : (
                  paginatedData.map((recipe, i) => (
                    <RecipeCard 
                      key={recipe.id} 
                      recipe={recipe as any} 
                      index={i}
                      isFavorite={favorites.includes(recipe.id)}
                      onToggleFavorite={toggleFavorite}
                      onClick={() => setSelectedRecipe(recipe)}
                    />
                  ))
                )}
              </div>
            ) : (
              <div className="glass-panel rounded-[3rem] overflow-hidden border border-white/10">
                <RecipeTable 
                  recipes={paginatedData} 
                  isLoading={isSearching} 
                  onRowClick={setSelectedRecipe} 
                />
              </div>
            )}

            <div className="mt-20">
              <Pagination 
                page={pagination.page} 
                limit={pagination.limit} 
                total={pagination.total} 
                onPageChange={(p) => setPagination(prev => ({...prev, page: p}))}
                onLimitChange={(l) => setPagination(prev => ({...prev, limit: l, page: 1}))}
              />
            </div>
          </div>
        )}
      </main>

      <RecipeDetailDrawer recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" onClick={() => !isAuthenticating && setIsLoginOpen(false)}></div>
          <div className="relative w-full max-w-md glass-panel rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.2)] animate-fade-in flex flex-col">
             <div className="scanline opacity-20"></div>
             <div className="p-12 space-y-8 text-center">
                <div className="w-20 h-20 bg-indigo-600/20 rounded-3xl mx-auto flex items-center justify-center border border-indigo-500/30">
                   <svg className={`w-10 h-10 text-indigo-400 ${isAuthenticating ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {isAuthenticating ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m0 14v1m8-8h-1M4 12H3m15.364-6.364l-.707.707M6.364 17.636l-.707.707M6.364 6.364l.707.707m11.314 11.314l.707.707" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3c1.737 0 3.36.439 4.777 1.217M10 21H6.05a10.047 10.047 0 01-3.213-3.213M14 21h3.95A10.048 10.048 0 0021 17.787M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      )}
                   </svg>
                </div>
                
                <div>
                   <h3 className="text-2xl font-serif font-black text-white tracking-tighter uppercase">
                     {isAuthenticating ? 'Scanning Bio-Node' : 'Neural Authentication'}
                   </h3>
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mt-2">Chef Sphere Identity Layer</p>
                </div>

                <div className="space-y-4">
                   <div className="relative">
                      <input 
                        type="text" 
                        disabled={isAuthenticating}
                        placeholder="Neural ID (e.g. Agent_001)"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-indigo-500/50 transition-all placeholder:text-slate-600"
                      />
                   </div>
                   <div className="relative">
                      <input 
                        type="password" 
                        disabled={isAuthenticating}
                        placeholder="Frequency Key"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-indigo-500/50 transition-all placeholder:text-slate-600"
                      />
                   </div>
                </div>

                <button 
                  onClick={handleLogin}
                  disabled={isAuthenticating}
                  className="w-full py-5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                >
                  {isAuthenticating ? 'Verifying Neural Pattern...' : 'Initialize Uplink'}
                </button>
             </div>
             
             <footer className="px-12 py-6 bg-white/5 border-t border-white/5 text-center">
                <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.5em]">Security Protocol: Level 5 Active</span>
             </footer>
          </div>
        </div>
      )}

      {/* Project Intel Modal */}
      {isIntelOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" onClick={() => setIsIntelOpen(false)}></div>
          <div className="relative w-full max-w-5xl glass-panel rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.2)] animate-fade-in flex flex-col max-h-[90vh]">
             <div className="scanline opacity-10"></div>
             <header className="px-12 py-10 border-b border-white/5 flex items-center justify-between">
                <div>
                   <h2 className="text-4xl font-serif font-black text-white tracking-tighter">Project Intel Overview</h2>
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.5em] mt-2">Chef Sphere Technical Briefing</p>
                </div>
                <button onClick={() => setIsIntelOpen(false)} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
             </header>

             <div className="flex-1 overflow-y-auto px-12 py-12 space-y-16">
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <div className="flex items-center space-x-3">
                         <div className="w-1.5 h-6 bg-indigo-500"></div>
                         <h3 className="text-sm font-black text-white uppercase tracking-widest">The Neural AI Layer</h3>
                      </div>
                      <p className="text-slate-400 leading-relaxed text-sm">
                         I integrated **Gemini 3 Flash** for deep culinary analysis and **Gemini 2.5 Flash Image** for visual synthesis. The app dynamically generates plating suggestions and high-end food photography for any of the 301+ archived recipes.
                      </p>
                   </div>
                   <div className="space-y-6">
                      <div className="flex items-center space-x-3">
                         <div className="w-1.5 h-6 bg-cyan-500"></div>
                         <h3 className="text-sm font-black text-white uppercase tracking-widest">Data Architecture</h3>
                      </div>
                      <p className="text-slate-400 leading-relaxed text-sm">
                         Designed a robust search engine supporting **operator-based queries** (e.g., Calories &lt;= 400). I built a custom pagination system with variable network density (15-50 nodes) for efficient large-scale data exploration.
                      </p>
                   </div>
                </section>
             </div>
             <footer className="px-12 py-8 bg-white/5 border-t border-white/5 text-center">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.5em]">System Status: Chef Sphere Operational</span>
             </footer>
          </div>
        </div>
      )}

      {/* Documentation Modal */}
      {isDocOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" onClick={() => setIsDocOpen(false)}></div>
          <div className="relative w-full max-w-4xl glass-panel rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(34,211,238,0.1)] animate-fade-in flex flex-col max-h-[85vh]">
             <header className="px-12 py-10 border-b border-white/5 flex items-center justify-between">
                <div>
                   <h2 className="text-4xl font-serif font-black text-white tracking-tighter">System Documentation</h2>
                   <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.5em] mt-2">v5.0 Operator Manual</p>
                </div>
                <button onClick={() => setIsDocOpen(false)} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
             </header>

             <div className="flex-1 overflow-y-auto px-12 py-12 space-y-12">
                <section className="space-y-6">
                   <h3 className="text-indigo-400 font-black text-xs uppercase tracking-widest">1. Operator-Based Querying</h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                         <code className="text-cyan-300 text-sm">{">= 4.5"}</code>
                         <p className="text-slate-500 text-xs mt-3">Filters recipes with a rating of 4.5 or higher.</p>
                      </div>
                      <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                         <code className="text-cyan-300 text-sm">{"<= 400"}</code>
                         <p className="text-slate-500 text-xs mt-3">Filters results to show items under 400 calories.</p>
                      </div>
                   </div>
                </section>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
