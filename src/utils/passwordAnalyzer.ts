import zxcvbn from 'zxcvbn';
import type { PasswordAnalysis, RadarData } from '../types/password.types';
import { calculateCrackTime } from './crackTimeCalculator';
import { detectPatterns } from './patternDetector';

/**
 * Main password analyzer that combines multiple analysis methods
 * @param password - The password string to analyze
 * @returns Complete password analysis object
 */
export const analyzePassword = (password: string): PasswordAnalysis => {
  if (!password) {
    return getEmptyAnalysis();
  }

  // Use zxcvbn for advanced analysis
  const zxcvbnResult = zxcvbn(password);

  // Calculate individual metrics
  const length = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecialChars = /[^A-Za-z0-9]/.test(password);

  // Calculate entropy (bits)
  const entropy = calculateEntropy(password);

  // Calculate crack times
  const crackTimes = calculateCrackTime(password, entropy);

  // Detect patterns and weaknesses
  const patterns = detectPatterns(password);

  // Generate suggestions
  const suggestions = generateSuggestions(password, {
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialChars,
    length,
    patterns,
    zxcvbnResult
  });

  // Calculate overall score (0-100)
  const score = calculateOverallScore({
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialChars,
    entropy,
    patterns,
    zxcvbnScore: zxcvbnResult.score
  });

  // Determine strength level
  const strength = getStrengthLevel(score);

  // Generate radar chart data
  const radarData = generateRadarData({
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialChars,
    entropy,
    patterns,
    score
  });

  return {
    score,
    strength,
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialChars,
    entropy,
    crackTimes,
    patterns,
    suggestions,
    zxcvbnScore: zxcvbnResult.score,
    radarData
  };
};

/**
 * Calculate password entropy in bits
 */
const calculateEntropy = (password: string): number => {
  let poolSize = 0;
  
  if (/[a-z]/.test(password)) poolSize += 26; // lowercase
  if (/[A-Z]/.test(password)) poolSize += 26; // uppercase
  if (/[0-9]/.test(password)) poolSize += 10; // digits
  if (/[^A-Za-z0-9]/.test(password)) poolSize += 32; // special characters
  
  if (poolSize === 0) return 0;
  
  // Entropy = log2(poolSize^length)
  const entropy = password.length * Math.log2(poolSize);
  return Math.round(entropy * 10) / 10;
};

/**
 * Calculate overall password score (0-100)
 */
const calculateOverallScore = (metrics: {
  length: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSpecialChars: boolean;
  entropy: number;
  patterns: any[];
  zxcvbnScore: number;
}): number => {
  let score = 0;

  // Length contribution (0-30 points)
  if (metrics.length >= 16) score += 30;
  else if (metrics.length >= 12) score += 25;
  else if (metrics.length >= 8) score += 15;
  else score += metrics.length * 1.5;

  // Character variety (0-25 points)
  const varietyScore = [
    metrics.hasUppercase,
    metrics.hasLowercase,
    metrics.hasNumbers,
    metrics.hasSpecialChars
  ].filter(Boolean).length * 6.25;
  score += varietyScore;

  // Entropy contribution (0-25 points)
  const entropyScore = Math.min(25, (metrics.entropy / 80) * 25);
  score += entropyScore;

  // zxcvbn score contribution (0-20 points)
  score += metrics.zxcvbnScore * 5;

  // Penalty for patterns (0 to -30 points)
  const patternPenalty = metrics.patterns.reduce((penalty, pattern) => {
    if (pattern.severity === 'high') return penalty - 10;
    if (pattern.severity === 'medium') return penalty - 5;
    return penalty - 2;
  }, 0);
  score += Math.max(-30, patternPenalty);

  return Math.max(0, Math.min(100, Math.round(score)));
};

/**
 * Determine strength level from score
 */
const getStrengthLevel = (score: number): PasswordAnalysis['strength'] => {
  if (score >= 80) return 'very-strong';
  if (score >= 60) return 'strong';
  if (score >= 40) return 'medium';
  if (score >= 20) return 'weak';
  return 'very-weak';
};

/**
 * Generate suggestions for password improvement
 */
const generateSuggestions = (
  password: string,
  metrics: any
): string[] => {
  const suggestions: string[] = [];

  if (metrics.length < 12) {
    suggestions.push(`Add ${12 - metrics.length} more characters for better security`);
  }

  if (!metrics.hasUppercase) {
    suggestions.push('Include uppercase letters (A-Z)');
  }

  if (!metrics.hasLowercase) {
    suggestions.push('Include lowercase letters (a-z)');
  }

  if (!metrics.hasNumbers) {
    suggestions.push('Add numbers (0-9)');
  }

  if (!metrics.hasSpecialChars) {
    suggestions.push('Use special characters (!@#$%^&*)');
  }

  if (metrics.patterns.length > 0) {
    suggestions.push('Avoid common patterns and sequences');
  }

  if (metrics.zxcvbnResult.feedback.suggestions.length > 0) {
    suggestions.push(...metrics.zxcvbnResult.feedback.suggestions);
  }

  // Avoid showing password in suggestions
  if (/^[a-z]+$/.test(password)) {
    suggestions.push('Mix letter cases instead of all lowercase');
  }

  if (/\d{3,}/.test(password)) {
    suggestions.push('Avoid long number sequences - place digits throughout');
  }

  return suggestions.slice(0, 5); // Limit to 5 suggestions
};

/**
 * Generate radar chart data
 */
const generateRadarData = (metrics: any): RadarData => {
  // Length score (0-100)
  const lengthScore = Math.min(100, (metrics.length / 16) * 100);

  // Complexity score (0-100)
  const complexityScore = [
    metrics.hasUppercase,
    metrics.hasLowercase,
    metrics.hasNumbers,
    metrics.hasSpecialChars
  ].filter(Boolean).length * 25;

  // Randomness score (0-100) - inverse of pattern count
  const randomnessScore = Math.max(0, 100 - (metrics.patterns.length * 15));

  // Unpredictability score (0-100) - based on entropy
  const unpredictabilityScore = Math.min(100, (metrics.entropy / 80) * 100);

  // Variety score (0-100) - character diversity
  const varietyScore = complexityScore;

  // Overall security score
  const overallSecurity = metrics.score;

  return {
    length: Math.round(lengthScore),
    complexity: Math.round(complexityScore),
    randomness: Math.round(randomnessScore),
    unpredictability: Math.round(unpredictabilityScore),
    variety: Math.round(varietyScore),
    overallSecurity: Math.round(overallSecurity)
  };
};

/**
 * Return empty analysis for blank password
 */
const getEmptyAnalysis = (): PasswordAnalysis => ({
  score: 0,
  strength: 'very-weak',
  length: 0,
  hasUppercase: false,
  hasLowercase: false,
  hasNumbers: false,
  hasSpecialChars: false,
  entropy: 0,
  crackTimes: {
    normalComputer: { seconds: 0, display: 'Instant', severity: 'instant' },
    powerfulGPU: { seconds: 0, display: 'Instant', severity: 'instant' },
    botnet: { seconds: 0, display: 'Instant', severity: 'instant' }
  },
  patterns: [],
  suggestions: ['Enter a password to begin analysis'],
  zxcvbnScore: 0,
  radarData: {
    length: 0,
    complexity: 0,
    randomness: 0,
    unpredictability: 0,
    variety: 0,
    overallSecurity: 0
  }
});
