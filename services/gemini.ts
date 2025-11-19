import { GoogleGenAI } from "@google/genai";
import { BotConfig } from '../types';

export const generatePineScript = async (config: BotConfig): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are an expert Pine Script v5 developer. 
    Generate a complete, production-ready, and error-free TradingView strategy script based on the following specification.
    
    **BOT NAME**: ${config.botName}
    **MARKET**: ${config.instrumentType}
    
    **STRATEGY OVERVIEW**:
    1. **Market Structure**: Identify swing highs/lows, Break of Structure (BOS), and Change of Character (CHOCH). 
       - ${config.detectBOS ? "Enable automatic BOS/CHOCH detection." : "Basic trend following only."}
    2. **Trend Filter**: Use EMA ${config.emaFastLength} and EMA ${config.emaSlowLength}. 
       - Uptrend if Price > EMA ${config.emaFastLength} > EMA ${config.emaSlowLength}.
       - Downtrend if Price < EMA ${config.emaFastLength} < EMA ${config.emaSlowLength}.
    3. **Momentum**: RSI (${config.rsiLength}).
       - Buy only if RSI < ${config.rsiOverbought}.
       - Sell only if RSI > ${config.rsiOversold}.
    4. **Zones**: ${config.detectSupplyDemand ? "Identify Supply and Demand zones for entry confirmation." : "No zone detection required."}

    **RISK MANAGEMENT**:
    - **Stop Loss**: ${config.stopLossType} ${config.stopLossType === 'ATR' ? `(ATR Length: ${config.atrPeriod}, Multiplier: ${config.atrMultiplier})` : ''}.
    - **Take Profit**: 
      - TP1: ${config.tp1Ratio}R
      - TP2: ${config.tp2Ratio}R
      - TP3: ${config.tp3Ratio}R
    - **Risk Per Trade**: ${config.riskPercent}% of equity.
    - **Trailing Stop**: ${config.useTrailingStop ? "Enabled" : "Disabled"}.
    
    **ALERTS**:
    - ${config.enableAlerts ? "Include 'alert()' function calls for Buy, Sell, and Exit events suitable for auto-trading webhooks." : "No alerts needed."}

    **CODE REQUIREMENTS**:
    - Use 'strategy()' for backtesting.
    - Use 'input()' for all configurable parameters so the user can change them in TradingView settings.
    - Include clear comments explaining the logic.
    - Plot the EMAs, Structural Points (HH, LL), and Zones visually on the chart.
    - Ensure correct syntax for Pine Script v5.
  `;

  try {
    // Using gemini-3-pro-preview for superior coding capabilities
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a senior quantitative developer specializing in Pine Script v5. You output only valid code blocks without excessive conversational filler.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No content generated from API.");

    // Extract code block if wrapped in markdown
    const match = text.match(/```(?:pine|pinescript)?\s*([\s\S]*?)\s*```/);
    return match ? match[1] : text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const analyzeStrategy = async (script: string): Promise<string> => {
   if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze the following Pine Script and provide a brief bulleted list of its potential strengths and weaknesses for a trader. \n\n Script: \n ${script.substring(0, 10000)}`, // Truncate to avoid token limits
    });

    return response.text || "Analysis returned no text.";
  } catch (error) {
    console.error("Analysis Error:", error);
    return "Failed to analyze strategy.";
  }
}