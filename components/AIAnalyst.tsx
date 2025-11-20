import React, { useState } from 'react';
import { analyzeInfrastructure } from '../services/geminiService';
import { DeviceConfig } from '../types';
import { Bot, Sparkles, AlertTriangle } from 'lucide-react';

interface Props {
  devices: DeviceConfig[];
  totalEps: number;
}

export const AIAnalyst: React.FC<Props> = ({ devices, totalEps }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeInfrastructure(devices, totalEps);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-slate-900 to-indigo-950/30 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
        
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Bot className="text-indigo-400" />
                AI OT Security Consultant
            </h2>
            {!analysis && (
                <button 
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/20"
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
        </div>

        {analysis ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div 
                    className="prose prose-invert prose-sm max-w-none text-slate-300"
                    dangerouslySetInnerHTML={{ __html: analysis }} 
                />
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-end">
                    <button 
                        onClick={() => setAnalysis(null)}
                        className="text-xs text-indigo-300 hover:text-white transition-colors"
                    >
                        Clear Analysis
                    </button>
                </div>
            </div>
        ) : (
            <div className="text-slate-400 text-sm bg-black/20 rounded-lg p-4 border border-white/5">
                <p className="flex items-start gap-2">
                    <InfoIcon />
                    Click "Analyze Architecture" to generate a customized report on your OT setup, identifying potential visibility gaps and justifying the EPS sizing for stakeholders.
                </p>
            </div>
        )}
    </div>
  );
};

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0 text-indigo-400"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
);
