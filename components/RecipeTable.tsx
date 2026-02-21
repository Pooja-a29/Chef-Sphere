import React from 'react';
import { Recipe } from '../frontend/types';
import StarRating from './StarRating';

interface RecipeTableProps {
  recipes: Recipe[];
  onRowClick: (recipe: Recipe) => void;
  isLoading: boolean;
}

const RecipeTable: React.FC<RecipeTableProps> = ({ recipes, onRowClick, isLoading }) => {
  if (isLoading) return (
    <div className="w-full flex flex-col items-center py-40 space-y-6">
      <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
      <span className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.5em]">Syncing Matrix...</span>
    </div>
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-white/5">
        <thead className="bg-slate-950/40">
          <tr>
            <th className="px-12 py-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Title</th>
            <th className="px-12 py-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Cuisine</th>
            <th className="px-12 py-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Rating</th>
            <th className="px-12 py-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Total Time</th>
            <th className="px-12 py-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Servings</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {recipes.map((recipe) => (
            <tr 
              key={recipe.id} 
              onClick={() => onRowClick(recipe)} 
              className="hover:bg-indigo-600/5 cursor-pointer transition-all group"
            >
              <td className="px-12 py-8 max-w-xs">
                <div className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors truncate">
                  {recipe.title}
                </div>
              </td>
              <td className="px-12 py-8">
                <span className="px-4 py-1.5 text-[10px] font-black bg-white/5 text-slate-400 rounded-lg uppercase tracking-widest group-hover:bg-indigo-600/20 group-hover:text-indigo-300 transition-all border border-white/5">
                  {recipe.cuisine}
                </span>
              </td>
              <td className="px-12 py-8">
                <StarRating rating={recipe.rating} />
              </td>
              <td className="px-12 py-8">
                <div className="flex items-center space-x-2 text-slate-300 font-mono text-sm">
                   <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   <span>{recipe.total_time || '--'} MIN</span>
                </div>
              </td>
              <td className="px-12 py-8">
                <span className="text-sm font-bold text-slate-500 group-hover:text-white transition-colors">
                  {recipe.serves.split(' ')[0]} Units
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecipeTable;