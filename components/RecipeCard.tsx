
import React from 'react';
import { Recipe } from '../frontend/types';
import StarRating from './StarRating';

interface RecipeCardProps {
  recipe: Recipe & { image?: string };
  onClick: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number, e: React.MouseEvent) => void;
  index: number;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick, isFavorite, onToggleFavorite, index }) => {
  return (
    <div 
      onClick={onClick}
      style={{ animationDelay: `${index * 50}ms` }}
      className="animate-fade-in group relative glass-panel rounded-[3rem] overflow-hidden cursor-pointer recipe-card-hover border border-white/5 flex flex-col h-full bg-slate-950/20"
    >
      <div className="relative h-72 overflow-hidden">
        {/* Main Recipe Image */}
        <img 
          src={recipe.image || `https://loremflickr.com/800/600/food,gourmet?lock=${recipe.id}`} 
          alt={recipe.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4000ms] ease-out opacity-80 group-hover:opacity-100"
        />
        
        {/* Gradients and Neural Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/40"></div>
        <div className="scanline hidden group-hover:block opacity-20"></div>
        
        {/* Abstract "Neural" Pattern Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] group-hover:opacity-[0.2] transition-all duration-1000 pointer-events-none">
           <svg className="w-64 h-64 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeWidth="0.5" strokeDasharray="1 2" />
           </svg>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 z-20">
          <button 
            onClick={(e) => onToggleFavorite(recipe.id, e)}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl backdrop-blur-3xl border transition-all duration-500 ${isFavorite ? 'bg-indigo-600 border-indigo-400 text-white shadow-2xl shadow-indigo-600/50 scale-110' : 'bg-black/40 border-white/10 text-white/70 hover:text-white hover:bg-white/10'}`}
          >
            <svg className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </div>
        
        <div className="absolute bottom-6 left-8 z-20 flex flex-wrap gap-2">
          <span className="px-4 py-1.5 bg-indigo-600/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest rounded-full border border-indigo-400/30">
            {recipe.cuisine}
          </span>
          <span className="px-4 py-1.5 bg-black/60 backdrop-blur-md text-[9px] font-black text-cyan-400 rounded-full uppercase tracking-widest border border-cyan-400/20">
            ID: {String(recipe.id).padStart(3, '0')}
          </span>
        </div>
      </div>

      <div className="p-10 flex-1 flex flex-col space-y-6">
        <div className="space-y-4">
          <h3 className="font-serif text-3xl text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-[1.1] tracking-tighter font-black">
            {recipe.title}
          </h3>
          <StarRating rating={recipe.rating} size="sm" />
        </div>

        <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed font-medium opacity-70">
          {recipe.description}
        </p>

        <div className="mt-auto pt-8 flex items-center justify-between border-t border-white/5">
          <div className="flex space-x-8">
            <div className="flex flex-col">
              <span className="text-[8px] text-slate-600 font-black uppercase tracking-widest mb-0.5">Complexity</span>
              <span className="text-sm font-black text-white group-hover:text-indigo-400 transition-colors uppercase font-mono">{recipe.total_time ? `${recipe.total_time}m` : 'Stable'}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] text-slate-600 font-black uppercase tracking-widest mb-0.5">Scale</span>
              <span className="text-sm font-black text-white group-hover:text-indigo-400 transition-colors uppercase font-mono">{recipe.serves.split(' ')[0]} Units</span>
            </div>
          </div>
          
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:bg-indigo-600 group-hover:border-indigo-400 group-hover:text-white transition-all duration-500 flex items-center justify-center text-indigo-400 shadow-xl">
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="3" d="M14 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
