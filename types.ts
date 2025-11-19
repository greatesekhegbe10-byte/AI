export enum RiskMethod {
  FIXED_PERCENT = 'Fixed % Risk',
  FIXED_LOT = 'Fixed Lot Size',
}

export enum StopLossType {
  ATR = 'ATR',
  STRUCTURE = 'Structure (Swing High/Low)',
  FIXED_PIPS = 'Fixed Pips/Points',
}

export interface BotConfig {
  botName: string;
  instrumentType: string; // Forex, Crypto, etc.
  emaFastLength: number;
  emaSlowLength: number;
  rsiLength: number;
  rsiOverbought: number;
  rsiOversold: number;
  riskMethod: RiskMethod;
  riskPercent: number;
  stopLossType: StopLossType;
  atrPeriod: number;
  atrMultiplier: number;
  tp1Ratio: number;
  tp2Ratio: number;
  tp3Ratio: number;
  useTrailingStop: boolean;
  enableAlerts: boolean;
  detectBOS: boolean;
  detectSupplyDemand: boolean;
}

export const DEFAULT_CONFIG: BotConfig = {
  botName: "Pro Trend Trader",
  instrumentType: "Crypto",
  emaFastLength: 50,
  emaSlowLength: 200,
  rsiLength: 14,
  rsiOverbought: 65,
  rsiOversold: 35,
  riskMethod: RiskMethod.FIXED_PERCENT,
  riskPercent: 1,
  stopLossType: StopLossType.STRUCTURE,
  atrPeriod: 14,
  atrMultiplier: 1.5,
  tp1Ratio: 1.5,
  tp2Ratio: 2.5,
  tp3Ratio: 4.0,
  useTrailingStop: true,
  enableAlerts: true,
  detectBOS: true,
  detectSupplyDemand: true,
};