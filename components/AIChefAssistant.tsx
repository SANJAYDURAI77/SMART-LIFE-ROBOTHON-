
import React, { useState } from 'react';
import { ChefHat, Wand2, X, Clock, Flame, Utensils } from 'lucide-react';
import { generateRecipe } from '../services/geminiService';
import { Recipe } from '../types';

const AIChefAssistant: React.FC = () => {
  const [ingredients, setIngredients] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    setIsLoading(true);
    try {
      const result = await generateRecipe(ingredients);
      setRecipe(result);
    } catch (error) {
      alert("Failed to generate recipe. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass rounded-[24px] p-6 border-white/10 relative overflow-hidden">
      <div className="absolute -right-12 -bottom-12 opacity-[0.03] rotate-12">
        <ChefHat className="w-64 h-64" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <ChefHat className="w-5 h-5 text-amber-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">AI Chef Assistant</span>
        </div>

        <h3 className="text-2xl font-bold mb-2">What's in your fridge?</h3>
        <p className="text-sm text-slate-400 mb-6">Enter ingredients and I'll dream up a personalized 5-star meal.</p>

        <div className="space-y-4">
          <textarea 
            placeholder="Eggs, Spinach, Smoked Salmon, Feta..."
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            className="w-full h-24 bg-slate-900/50 border border-white/10 rounded-2xl p-4 focus:outline-none focus:ring-1 focus:ring-amber-500/40 resize-none"
          />
          
          <button 
            onClick={handleGenerate}
            disabled={isLoading || !ingredients.trim()}
            className="w-full bg-slate-50 text-slate-950 py-4 rounded-2xl font-bold hover:bg-white transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                AI Creating Recipe...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Smart Recipe
              </>
            )}
          </button>
        </div>
      </div>

      {/* Recipe Overlay */}
      {recipe && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-xl animate-in fade-in zoom-in duration-300">
          <div className="glass max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-[32px] p-8 border-white/20 shadow-2xl relative">
            <button 
              onClick={() => setRecipe(null)}
              className="absolute top-6 right-6 p-2 rounded-full glass hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-amber-500/20 text-amber-400">
                <ChefHat className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-50">{recipe.name}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400"><Clock className="w-3.5 h-3.5" /> 25 min</span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400"><Flame className="w-3.5 h-3.5" /> Healthy</span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400"><Utensils className="w-3.5 h-3.5" /> Intermediate</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-4">Ingredients</h4>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2">
                <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-4">Instructions</h4>
                <div className="space-y-6">
                  {recipe.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="text-2xl font-black text-slate-800">{i + 1}</span>
                      <p className="text-sm text-slate-300 leading-relaxed pt-1">{step}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <h5 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Chef Agent Note</h5>
                  <p className="text-sm text-slate-300 italic">"{recipe.chefNote}"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChefAssistant;
