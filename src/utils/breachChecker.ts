import CryptoJS from 'crypto-js';
import type { BreachCheckResult } from '../types/password.types';

/**
 * Check if password has been exposed in data breaches using HIBP API
 * Uses k-anonymity model - only sends first 5 chars of SHA-1 hash
 * @param password - The password to check
 * @returns Promise with breach check result
 */
export const checkPasswordBreach = async (password: string): Promise<BreachCheckResult> => {
  if (!password) {
    return {
      isBreached: false,
      loading: false,
      error: 'No password provided'
    };
  }

  try {
    // Generate SHA-1 hash of password
    const hash = CryptoJS.SHA1(password).toString(CryptoJS.enc.Hex).toUpperCase();
    
    // Use k-anonymity: only send first 5 characters
    const hashPrefix = hash.substring(0, 5);
    const hashSuffix = hash.substring(5);

    // Call HIBP API
    const response = await fetch(
      `https://api.pwnedpasswords.com/range/${hashPrefix}`,
      {
        method: 'GET',
        headers: {
          'Add-Padding': 'true' // Add padding for better privacy
        }
      }
    );

    if (!response.ok) {
      throw new Error('Failed to check password breach status');
    }

    const text = await response.text();
    
    // Parse response - format is "SUFFIX:COUNT\r\n"
    const hashes = text.split('\r\n');
    
    for (const line of hashes) {
      const [suffix, count] = line.split(':');
      if (suffix === hashSuffix) {
        return {
          isBreached: true,
          count: parseInt(count, 10),
          loading: false
        };
      }
    }

    // Not found in breaches
    return {
      isBreached: false,
      loading: false
    };

  } catch (error) {
    console.error('Error checking password breach:', error);
    return {
      isBreached: false,
      loading: false,
      error: 'Failed to check breach status. Please try again.'
    };
  }
};

/**
 * Format breach count for display
 */
export const formatBreachCount = (count: number): string => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M+`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K+`;
  }
  return count.toString();
};
