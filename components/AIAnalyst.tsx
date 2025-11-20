import React, { useState } from 'react';
import { analyzeInfrastructure } from '../services/geminiService';
import { DeviceConfig } from '../types';
import { Bot, Sparkles, Key, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Props {
  devices: DeviceConfig[];
  totalEps: number;
}

export const AIAnalyst: React.FC<Props> = ({ devices, totalEps }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [customKey, setCustomKey] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setError(null);
    setLoading(true);
    
    // Use custom key if provided, otherwise service checks env
    const result = await analyzeInfrastructure(devices, totalEps, customKey || undefined);
    
    if (result === "MISSING_KEY") {
        setShowKeyInput(true);
        setAnalysis(null);
    } else {
        setAnalysis(result);
        setShowKeyInput(false);
    }
    
    setLoading(false);
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-slate-900 to-indigo-950/30 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden shadow-lg shadow-black/40">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Bot className="text-indigo-400" />
                AI OT Security Consultant
            </h2>
            
            <div className="flex items-center gap-2">
                {!showKeyInput && !analysis && (
                    <button 
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/20 w-full sm:w-auto justify-center"
                    >
                        {loading ? (
                            <span className="animate-pulse">Analyzing...</span>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                Analyze Architecture
                            </>
                        )}
                    </button>
                )}
                
                {/* Optional Key Button (hidden if analysis is showing to keep clean) */}
                {!analysis && !showKeyInput && (
                    <button 
                        onClick={() => setShowKeyInput(true)}
                        className="p-2 text-slate-500 hover:text-indigo-300 transition-colors"
                        title="Configure API Key"
                    >
                        <Key className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>

        {/* API Key Input Form */}
        {showKeyInput && !analysis && (
            <div className="mb-4 p-4 bg-slate-900/80 border border-indigo-500/30 rounded-lg animate-in fade-in slide-in-from-top-2">
                <div className="flex items-start gap-3 mb-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                        <h3 className="text-sm font-medium text-white">API Key Required</h3>
                        <p className="text-xs text-slate-400 mt-1">
                            To run the AI analysis directly in your browser (without a backend), please provide a Google Gemini API Key. 
                            Your key is used only for this session and is not stored.
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <input 
                        type="password"
                        placeholder="Paste Gemini API Key here..."
                        value={customKey}
                        onChange={(e) => setCustomKey(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none"
                    />
                    <button 
                        onClick={handleAnalyze}
                        disabled={!customKey}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50 transition-colors"
                    >
                        Analyze
                    </button>
                    <button 
                        onClick={() => setShowKeyInput(false)}
                        className="text-slate-400 hover:text-white px-3 py-2 text-sm"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        )}

        {analysis ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div 
                    className="prose prose-invert prose-sm max-w-none text-slate-300"
                    dangerouslySetInnerHTML={{ __html: analysis }} 
                />
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-end">
                    <button 
                        onClick={() => setAnalysis(null)}
                        className="text-xs text-indigo-300 hover:text-white transition-colors flex items-center gap-1"
                    >
                        <CheckCircle2 className="w-3 h-3" />
                        Analysis Complete (Clear)
                    </button>
                </div>
            </div>
        ) : (
            !showKeyInput && (
                <div className="text-slate-400 text-sm bg-black/20 rounded-lg p-4 border border-white/5">
                    <p className="flex items-start gap-2 leading-relaxed">
                        <InfoIcon />
                        <span>
                            Click <strong>"Analyze Architecture"</strong> to generate a customized report on your OT setup. 
                            The AI will identify visibility gaps (e.g., missing PLCs) and help justify the EPS sizing package to your management.
                        </span>
                    </p>
                </div>
            )
        )}
    </div>
  );
};

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0 text-indigo-400 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
);