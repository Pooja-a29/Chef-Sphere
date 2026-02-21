
import React, { useState, useEffect } from 'react';
import { Recipe } from '../frontend/types';
import { GoogleGenAI } from '@google/genai';
import StarRating from './StarRating';

interface RecipeDetailDrawerProps {
  recipe: Recipe | null;
  onClose: () => void;
}

const RecipeDetailDrawer: React.FC<RecipeDetailDrawerProps> = ({ recipe, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'method'>('overview');
  const [timeExpanded, setTimeExpanded] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  useEffect(() => {
    if (recipe) {
      setActiveTab('overview');
      setTimeExpanded(false);
      setAiInsight(null);
      setGeneratedImageUrl(null);
    }
  }, [recipe?.id]);

  if (!recipe) return null;

  const handleAskGemini = async () => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a world-class chef, provide high-end culinary plating tips and a beverage pairing for this specific recipe: ${recipe.title}. Description: ${recipe.description}. Keep it concise and professional.`
      });
      setAiInsight(response.text || 'No insights found.');
    } catch (error) {
      console.error("AI Insight Error:", error);
      setAiInsight('Intelligence layer offline.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    setIsGeneratingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { text: `A professional, high-end food photography shot of ${recipe.title}. The dish is described as: ${recipe.description}. Style: Minimalist, soft natural lighting, gourmet plating.` }
          ]
        },
        config: {
          imageConfig: { aspectRatio: "16:9" }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setGeneratedImageUrl(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Image generation failed", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const nutritionFields = [
    { label: 'Calories', key: 'calories' },
    { label: 'Carbs', key: 'carbohydrateContent' },
    { label: 'Cholesterol', key: 'cholesterolContent' },
    { label: 'Fiber', key: 'fiberContent' },
    { label: 'Protein', key: 'proteinContent' },
    { label: 'Fat', key: 'fatContent' },
    { label: 'Sodium', key: 'sodiumContent' },
    { label: 'Sugar', key: 'sugarContent' }
  ];

  return (
    <>
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[50] transition-opacity duration-500" onClick={onClose}></div>
      <div className="fixed inset-y-0 right-0 max-w-2xl w-full bg-[#020617] shadow-2xl z-[60] overflow-hidden flex flex-col animate-fade-in border-l border-white/10">
        
        {/* Dynamic Image Header */}
        <div className="relative h-72 w-full bg-slate-900 overflow-hidden group">
          {generatedImageUrl ? (
            <img src={generatedImageUrl} className="w-full h-full object-cover animate-fade-in" alt={recipe.title} />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
              <svg className="w-16 h-16 text-slate-800 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {!isGeneratingImage && (
                <button 
                  onClick={handleGenerateImage}
                  className="px-6 py-2 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-500/30 transition-all"
                >
                  Synthesize Visual Node
                </button>
              )}
            </div>
          )}
          {isGeneratingImage && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Rendering Neural Image...</span>
              </div>
            </div>
          )}
          <button onClick={onClose} className="absolute top-6 right-6 p-3 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-all z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent"></div>
        </div>

        <div className="px-10 pb-10 flex-1 overflow-y-auto space-y-10">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
               <span className="px-3 py-1 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg">{recipe.cuisine}</span>
               <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{recipe.Country_State}</span>
            </div>
            <h2 className="text-5xl font-serif text-white leading-tight font-black tracking-tighter">{recipe.title}</h2>
            
            <StarRating rating={recipe.rating} size="lg" />

            <div className="pt-4 flex items-center justify-between border-y border-white/5 py-6">
              <button 
                onClick={() => setTimeExpanded(!timeExpanded)}
                className="flex items-center space-x-4 group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Execution Time</span>
                  <span className="text-xl font-black text-indigo-400">{recipe.total_time || '--'} MIN</span>
                </div>
                <div className={`p-2 rounded-xl bg-white/5 group-hover:bg-indigo-600/20 transition-all ${timeExpanded ? 'rotate-180' : ''}`}>
                  <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </button>
              <div className="flex flex-col text-right">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Serving Matrix</span>
                <span className="text-xl font-black text-slate-300">{recipe.serves}</span>
              </div>
            </div>
            
            {timeExpanded && (
              <div className="grid grid-cols-2 gap-4 animate-fade-in p-6 bg-indigo-600/5 rounded-2xl border border-indigo-500/10">
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Preparation</span>
                  <p className="text-sm font-bold text-slate-300">{recipe.prep_time || '--'}m</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Cooking</span>
                  <p className="text-sm font-bold text-slate-300">{recipe.cook_time || '--'}m</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-2 p-1 bg-slate-900/50 rounded-2xl border border-white/5">
            {['overview', 'ingredients', 'method'].map(t => (
              <button key={t} onClick={() => setActiveTab(t as any)} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-300'}`}>{t}</button>
            ))}
          </div>

          <div className="space-y-12 pb-20">
            {activeTab === 'overview' && (
              <div className="space-y-12 animate-fade-in">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Culinary Thesis</h4>
                  <p className="text-xl font-serif italic text-slate-400 leading-relaxed">"{recipe.description}"</p>
                </div>

                <section className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Nutritional DNA</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {nutritionFields.map((field) => (
                      <div key={field.key} className="flex flex-col bg-white/5 p-4 rounded-xl border border-white/5">
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-1">{field.label}</span>
                        <span className="text-xs font-black text-indigo-400">{(recipe.nutrients as any)?.[field.key] || '--'}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {aiInsight ? (
                  <div className="p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] text-slate-300 text-sm leading-relaxed animate-fade-in relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-10 -mt-10"></div>
                    <div className="flex items-center space-x-3 mb-4"><div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div><span className="text-[9px] font-black uppercase tracking-widest text-indigo-400">Neural Expert Insight</span></div>
                    <div className="relative z-10 font-medium">
                      {aiInsight}
                    </div>
                  </div>
                ) : (
                  <button onClick={handleAskGemini} disabled={isAiLoading} className="w-full py-6 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-500 transition-all flex items-center justify-center space-x-3 group">
                    {isAiLoading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM6.464 14.95l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414z" /></svg>
                        <span>Request Neural Pairing Insight</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="space-y-8 animate-fade-in">
                <h3 className="text-3xl font-serif text-white font-black tracking-tighter">Archive Inventory</h3>
                <div className="grid grid-cols-1 gap-3">
                  {recipe.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-center p-5 bg-white/5 rounded-2xl border border-white/5 text-slate-300 font-medium group hover:bg-white/[0.08] transition-all">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mr-4 group-hover:scale-150 transition-transform"></div>
                      <span className="text-sm">{ing}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'method' && (
              <div className="space-y-8 animate-fade-in pb-20">
                <h3 className="text-3xl font-serif text-white font-black tracking-tighter">Execution Protocol</h3>
                <div className="space-y-6">
                  {recipe.instructions.map((step, i) => (
                    <div key={i} className="flex flex-col p-8 bg-white/5 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 text-7xl font-serif font-black text-indigo-500/5 select-none">{String(i+1).padStart(2,'0')}</div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Phase {i+1}</span>
                      </div>
                      <p className="text-slate-300 text-lg leading-relaxed relative z-10">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-10 py-10 border-t border-white/5 bg-slate-900/40">
          <button 
            onClick={() => window.open(recipe.URL, '_blank')} 
            className="w-full py-5 bg-white text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-xl"
          >
            Launch External Protocol Link
          </button>
        </div>
      </div>
    </>
  );
};

export default RecipeDetailDrawer;
