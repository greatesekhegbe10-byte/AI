import React, { useState } from 'react';
import { analyzeStrategy } from '../services/gemini';

interface CodeDisplayProps {
  code: string;
  isLoading: boolean;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, isLoading }) => {
  const [copied, setCopied] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAnalyze = async () => {
    if (!code) return;
    setIsAnalyzing(true);
    try {
        const result = await analyzeStrategy(code);
        setAnalysis(result);
    } catch (e) {
        setAnalysis("Could not analyze strategy at this time.");
    } finally {
        setIsAnalyzing(false);
    }
  }

  if (isLoading) {
    return (
      <div className="h-full w-full bg-slate-900 rounded-xl border border-slate-800 flex flex-col items-center justify-center min-h-[400px] p-8">
        <div className="relative w-24 h-24 mb-8">
           <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-700 rounded-full"></div>
           <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Generating Strategy...</h3>
        <p className="text-slate-400 text-center max-w-md">
          Our AI is analyzing market structures, calculating risk parameters, and writing your custom Pine Script v5 code. This may take a few seconds.
        </p>
      </div>
    );
  }

  if (!code) {
    return (
      <div className="h-full w-full bg-slate-900 rounded-xl border border-slate-800 flex flex-col items-center justify-center min-h-[400px] p-8 text-slate-500 border-dashed">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
        <p className="text-center">Configure your bot settings on the left and click "Generate" to see the code here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 lg:h-full w-full">
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl lg:h-full h-auto w-full">
        <div className="flex items-center justify-between px-4 py-3 bg-slate-800/50 border-b border-slate-700 sticky top-0 z-10 backdrop-blur-md">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-xs font-mono text-slate-400">strategy.pine</span>
            </div>
            <div className="flex items-center gap-2">
                <button 
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="text-xs px-3 py-1.5 rounded-md bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 transition-colors disabled:opacity-50"
                >
                    {isAnalyzing ? 'Analyzing...' : 'AI Audit'}
                </button>
                <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white transition-all"
                >
                    {copied ? (
                        <>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                        </svg>
                        Copied
                        </>
                    ) : (
                        <>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                        </svg>
                        Copy Code
                        </>
                    )}
                </button>
            </div>
        </div>
        <div className="lg:flex-1 lg:overflow-auto h-auto p-4 bg-[#0d1117] w-full">
            <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap break-words leading-relaxed w-full">
            {code}
            </pre>
        </div>
      </div>

      {analysis && (
        <div className="bg-slate-800/50 rounded-xl border border-indigo-500/30 p-4 text-sm animate-fade-in">
            <h4 className="text-indigo-400 font-semibold mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Strategy Audit
            </h4>
            <div className="text-slate-300 prose prose-invert max-w-none prose-sm">
                {analysis.split('\n').map((line, i) => (
                    <p key={i} className="mb-1">{line}</p>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default CodeDisplay;