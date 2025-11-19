import React from 'react';
import { BotConfig, RiskMethod, StopLossType } from '../types';

interface ConfigPanelProps {
  config: BotConfig;
  setConfig: React.Dispatch<React.SetStateAction<BotConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig, onGenerate, isGenerating }) => {
  
  const handleChange = (field: keyof BotConfig, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col gap-4 lg:h-full lg:overflow-y-auto lg:pr-2 pb-4 lg:pb-12">
      <div className="space-y-8">
        
        {/* Section 1: Strategy Basics */}
        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
            </svg>
            Strategy Logic
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400">Bot Name</label>
              <input 
                type="text" 
                value={config.botName}
                onChange={(e) => handleChange('botName', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Market Type</label>
                <select 
                    value={config.instrumentType}
                    onChange={(e) => handleChange('instrumentType', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                >
                    <option value="Crypto">Cryptocurrency</option>
                    <option value="Forex">Forex</option>
                    <option value="Indices">Indices</option>
                    <option value="Stocks">Stocks</option>
                </select>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Fast EMA</label>
                <input 
                    type="number" 
                    value={config.emaFastLength}
                    onChange={(e) => handleChange('emaFastLength', parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
             </div>
             <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Slow EMA</label>
                <input 
                    type="number" 
                    value={config.emaSlowLength}
                    onChange={(e) => handleChange('emaSlowLength', parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
             </div>
          </div>

          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-700 cursor-pointer hover:bg-slate-900 transition-colors">
                <input 
                    type="checkbox" 
                    checked={config.detectBOS}
                    onChange={(e) => handleChange('detectBOS', e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 bg-slate-800 border-slate-600 focus:ring-emerald-500 focus:ring-offset-slate-900" 
                />
                <span className="text-sm text-slate-200">Detect Break of Structure (BOS)</span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-700 cursor-pointer hover:bg-slate-900 transition-colors">
                <input 
                    type="checkbox" 
                    checked={config.detectSupplyDemand}
                    onChange={(e) => handleChange('detectSupplyDemand', e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 bg-slate-800 border-slate-600 focus:ring-emerald-500 focus:ring-offset-slate-900" 
                />
                <span className="text-sm text-slate-200">Detect Supply & Demand Zones</span>
            </label>
          </div>
        </div>

        {/* Section 2: Indicators */}
        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
             </svg>
             Momentum (RSI)
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Length</label>
                <input 
                    type="number" 
                    value={config.rsiLength}
                    onChange={(e) => handleChange('rsiLength', parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Overbought</label>
                <input 
                    type="number" 
                    value={config.rsiOverbought}
                    onChange={(e) => handleChange('rsiOverbought', parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400">Oversold</label>
                <input 
                    type="number" 
                    value={config.rsiOversold}
                    onChange={(e) => handleChange('rsiOversold', parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
          </div>
        </div>

        {/* Section 3: Risk Management */}
        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-rose-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.243-8.25-3.285z" />
             </svg>
             Risk & Money Management
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-400">Stop Loss Type</label>
                    <select 
                        value={config.stopLossType}
                        onChange={(e) => handleChange('stopLossType', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                    >
                        {Object.values(StopLossType).map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-400">Risk % Per Trade</label>
                    <input 
                        type="number" 
                        step="0.1"
                        value={config.riskPercent}
                        onChange={(e) => handleChange('riskPercent', parseFloat(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                    />
                 </div>
            </div>

            {config.stopLossType === StopLossType.ATR && (
                 <div className="grid grid-cols-2 gap-4 bg-slate-900/50 p-3 rounded-lg">
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400">ATR Length</label>
                        <input 
                            type="number" 
                            value={config.atrPeriod}
                            onChange={(e) => handleChange('atrPeriod', parseInt(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-400">ATR Multiplier</label>
                        <input 
                            type="number" 
                            step="0.1"
                            value={config.atrMultiplier}
                            onChange={(e) => handleChange('atrMultiplier', parseFloat(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>
                 </div>
            )}

            <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400">Take Profit Targets (Risk:Reward Ratio)</label>
                <div className="grid grid-cols-3 gap-2">
                    <div className="relative">
                        <span className="absolute left-2 top-2 text-xs text-slate-500">TP1</span>
                        <input 
                            type="number" step="0.1" value={config.tp1Ratio}
                            onChange={(e) => handleChange('tp1Ratio', parseFloat(e.target.value))}
                            className="w-full pl-8 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>
                    <div className="relative">
                        <span className="absolute left-2 top-2 text-xs text-slate-500">TP2</span>
                        <input 
                            type="number" step="0.1" value={config.tp2Ratio}
                            onChange={(e) => handleChange('tp2Ratio', parseFloat(e.target.value))}
                            className="w-full pl-8 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>
                    <div className="relative">
                        <span className="absolute left-2 top-2 text-xs text-slate-500">TP3</span>
                        <input 
                            type="number" step="0.1" value={config.tp3Ratio}
                            onChange={(e) => handleChange('tp3Ratio', parseFloat(e.target.value))}
                            className="w-full pl-8 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>
                </div>
            </div>
            
             <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                        type="checkbox" 
                        checked={config.useTrailingStop}
                        onChange={(e) => handleChange('useTrailingStop', e.target.checked)}
                        className="w-4 h-4 rounded text-rose-500 bg-slate-800 border-slate-600 focus:ring-rose-500" 
                    />
                    <span className="text-sm text-slate-200">Trailing Stop</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                        type="checkbox" 
                        checked={config.enableAlerts}
                        onChange={(e) => handleChange('enableAlerts', e.target.checked)}
                        className="w-4 h-4 rounded text-rose-500 bg-slate-800 border-slate-600 focus:ring-rose-500" 
                    />
                    <span className="text-sm text-slate-200">Include Alerts</span>
                </label>
             </div>
          </div>
        </div>

        <button 
            onClick={onGenerate}
            disabled={isGenerating}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold shadow-lg shadow-emerald-900/50 transform transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            {isGenerating ? (
                <>
                 <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Forging Strategy...
                </>
            ) : (
                <>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v2.5h-2.5a.75.75 0 000 1.5h2.5v2.5a.75.75 0 001.5 0v-2.5h2.5a.75.75 0 000-1.5h-2.5v-2.5z" clipRule="evenodd" />
                 </svg>
                 Generate Pine Script
                </>
            )}
        </button>
        
        <p className="text-center text-xs text-slate-600 pb-4">
            Generates Pine Script v5 compatible with TradingView.
        </p>
      </div>
    </div>
  );
};

export default ConfigPanel;