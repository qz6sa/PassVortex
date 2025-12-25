import type { CrackTime } from '../types/password.types';

/**
 * Calculate estimated time to crack password using different methods
 * @param password - The password to analyze
 * @param entropy - Pre-calculated entropy value
 * @returns Crack time estimates for different attack methods
 */
export const calculateCrackTime = (password: string, entropy: number): CrackTime => {
  // Attack speeds (attempts per second)
  const NORMAL_COMPUTER = 100; // 100 attempts/second (basic online attack)
  const POWERFUL_GPU = 100_000_000_000; // 100 billion attempts/second
  const BOTNET = 1_000_000_000_000; // 1 trillion attempts/second

  // Calculate total possible combinations from entropy
  // Total combinations = 2^entropy
  const totalCombinations = Math.pow(2, entropy);

  // Average time to crack = (total combinations / 2) / attempts per second
  // We divide by 2 because on average, the password would be found halfway through
  const avgCombinations = totalCombinations / 2;

  const normalTime = avgCombinations / NORMAL_COMPUTER;
  const gpuTime = avgCombinations / POWERFUL_GPU;
  const botnetTime = avgCombinations / BOTNET;

  return {
    normalComputer: formatTimeEstimate(normalTime),
    powerfulGPU: formatTimeEstimate(gpuTime),
    botnet: formatTimeEstimate(botnetTime)
  };
};

/**
 * Format time in seconds to human-readable format
 * @param seconds - Time in seconds
 * @returns Formatted time estimate with severity
 */
const formatTimeEstimate = (seconds: number): CrackTime['normalComputer'] => {
  if (!isFinite(seconds) || seconds > 1e20) {
    return {
      seconds: Infinity,
      display: 'Centuries+',
      severity: 'very-slow'
    };
  }

  let display: string;
  let severity: CrackTime['normalComputer']['severity'];

  if (seconds < 1) {
    display = 'Instant';
    severity = 'instant';
  } else if (seconds < 60) {
    display = `${Math.round(seconds)} seconds`;
    severity = 'instant';
  } else if (seconds < 3600) {
    const minutes = Math.round(seconds / 60);
    display = `${minutes} minute${minutes > 1 ? 's' : ''}`;
    severity = 'fast';
  } else if (seconds < 86400) {
    const hours = Math.round(seconds / 3600);
    display = `${hours} hour${hours > 1 ? 's' : ''}`;
    severity = 'fast';
  } else if (seconds < 2592000) { // 30 days
    const days = Math.round(seconds / 86400);
    display = `${days} day${days > 1 ? 's' : ''}`;
    severity = 'moderate';
  } else if (seconds < 31536000) { // 1 year
    const months = Math.round(seconds / 2592000);
    display = `${months} month${months > 1 ? 's' : ''}`;
    severity = 'moderate';
  } else if (seconds < 3153600000) { // 100 years
    const years = Math.round(seconds / 31536000);
    display = `${years} year${years > 1 ? 's' : ''}`;
    severity = 'slow';
  } else {
    const centuries = Math.round(seconds / 3153600000);
    display = `${centuries} ${centuries > 1 ? 'centuries' : 'century'}`;
    severity = 'very-slow';
  }

  return {
    seconds,
    display,
    severity
  };
};

/**
 * Get color coding for crack time severity
 */
export const getCrackTimeSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'instant':
      return 'text-red-600 dark:text-red-400';
    case 'fast':
      return 'text-orange-600 dark:text-orange-400';
    case 'moderate':
      return 'text-yellow-600 dark:text-yellow-400';
    case 'slow':
      return 'text-green-600 dark:text-green-400';
    case 'very-slow':
      return 'text-emerald-600 dark:text-emerald-400';
    default:
      return 'text-gray-600 dark:text-gray-400';
  }
};
