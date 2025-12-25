// Type definitions for password analysis system

export interface PasswordAnalysis {
  score: number; // 0-100
  strength: 'very-weak' | 'weak' | 'medium' | 'strong' | 'very-strong';
  length: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSpecialChars: boolean;
  entropy: number;
  crackTimes: CrackTime;
  patterns: PatternWarning[];
  suggestions: string[];
  zxcvbnScore: number; // 0-4 from zxcvbn
  radarData: RadarData;
}

export interface CrackTime {
  normalComputer: TimeEstimate;
  powerfulGPU: TimeEstimate;
  botnet: TimeEstimate;
}

export interface TimeEstimate {
  seconds: number;
  display: string;
  severity: 'instant' | 'fast' | 'moderate' | 'slow' | 'very-slow';
}

export interface PatternWarning {
  type: 'repetition' | 'sequence' | 'dictionary' | 'date' | 'common';
  message: string;
  severity: 'low' | 'medium' | 'high';
}

export interface RadarData {
  length: number;
  complexity: number;
  randomness: number;
  unpredictability: number;
  variety: number;
  overallSecurity: number;
}

export interface GeneratorOptions {
  length: number;
  useUppercase: boolean;
  useLowercase: boolean;
  useNumbers: boolean;
  useSpecialChars: boolean;
  avoidAmbiguous: boolean;
}

export interface BreachCheckResult {
  isBreached: boolean;
  count?: number;
  loading: boolean;
  error?: string;
}

export type Theme = 'light' | 'dark';
