import type { PatternWarning } from '../types/password.types';

/**
 * Detect common patterns and weaknesses in passwords
 * @param password - The password to analyze
 * @returns Array of pattern warnings
 */
export const detectPatterns = (password: string): PatternWarning[] => {
  const warnings: PatternWarning[] = [];

  // Check for repetition patterns (aaa, 111, etc.)
  if (hasRepetition(password)) {
    warnings.push({
      type: 'repetition',
      message: 'Contains repeated characters (e.g., "aaa" or "111")',
      severity: 'medium'
    });
  }

  // Check for sequences (abc, 123, etc.)
  if (hasSequence(password)) {
    warnings.push({
      type: 'sequence',
      message: 'Contains sequential patterns (e.g., "abc" or "123")',
      severity: 'medium'
    });
  }

  // Check for common/weak passwords
  if (isCommonPassword(password)) {
    warnings.push({
      type: 'common',
      message: 'This is a commonly used password - highly vulnerable',
      severity: 'high'
    });
  }

  // Check for keyboard patterns (qwerty, asdf, etc.)
  if (hasKeyboardPattern(password)) {
    warnings.push({
      type: 'sequence',
      message: 'Contains keyboard pattern (e.g., "qwerty" or "asdf")',
      severity: 'high'
    });
  }

  // Check for date patterns (1990, 2023, etc.)
  if (hasDatePattern(password)) {
    warnings.push({
      type: 'date',
      message: 'Contains date pattern - avoid birth years or common dates',
      severity: 'medium'
    });
  }

  // Check for dictionary words
  if (hasDictionaryWord(password)) {
    warnings.push({
      type: 'dictionary',
      message: 'Contains common dictionary words',
      severity: 'medium'
    });
  }

  return warnings;
};

/**
 * Check for repeated characters (aaa, 111, etc.)
 */
const hasRepetition = (password: string): boolean => {
  // Check for 3+ repeated characters
  return /(.)\1{2,}/.test(password);
};

/**
 * Check for sequential patterns
 */
const hasSequence = (password: string): boolean => {
  const sequences = [
    'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk', 'jkl', 
    'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst', 'stu', 'tuv',
    'uvw', 'vwx', 'wxy', 'xyz',
    '123', '234', '345', '456', '567', '678', '789', '890',
    'cba', 'dcb', 'edc', 'fed', 'gfe', 'hgf', 'ihg', 'jih', 'kji', 'lkj',
    '321', '432', '543', '654', '765', '876', '987'
  ];

  const lowerPassword = password.toLowerCase();
  return sequences.some(seq => lowerPassword.includes(seq));
};

/**
 * Check for common/weak passwords
 */
const isCommonPassword = (password: string): boolean => {
  const commonPasswords = [
    'password', 'password123', '123456', '12345678', 'qwerty', 'abc123',
    'monkey', '1234567', 'letmein', 'trustno1', 'dragon', 'baseball',
    'iloveyou', 'master', 'sunshine', 'ashley', 'bailey', 'passw0rd',
    'shadow', '123123', '654321', 'superman', 'qazwsx', 'michael',
    'football', 'welcome', 'jesus', 'ninja', 'mustang', 'password1',
    'admin', 'root', 'user', 'test', 'guest', 'login', '1234'
  ];

  const lowerPassword = password.toLowerCase();
  return commonPasswords.some(common => lowerPassword.includes(common));
};

/**
 * Check for keyboard patterns
 */
const hasKeyboardPattern = (password: string): boolean => {
  const keyboardPatterns = [
    'qwerty', 'qwertyuiop', 'asdf', 'asdfgh', 'zxcv', 'zxcvbn',
    'qwer', 'wert', 'erty', 'rtyu', 'tyui', 'yuio', 'uiop',
    'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl',
    'xcvb', 'cvbn', 'vbnm',
    '1qaz', '2wsx', '3edc', '4rfv', '5tgb', '6yhn', '7ujm', '8ik,', '9ol.',
    'qazwsx', 'wsxedc', 'edcrfv'
  ];

  const lowerPassword = password.toLowerCase();
  return keyboardPatterns.some(pattern => lowerPassword.includes(pattern));
};

/**
 * Check for date patterns (years, etc.)
 */
const hasDatePattern = (password: string): boolean => {
  // Check for 4-digit years (1900-2099)
  const yearPattern = /19\d{2}|20\d{2}/;
  
  // Check for date formats (MMDD, DDMM)
  const datePattern = /(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/;
  
  return yearPattern.test(password) || datePattern.test(password);
};

/**
 * Check for common dictionary words
 */
const hasDictionaryWord = (password: string): boolean => {
  const commonWords = [
    'love', 'admin', 'user', 'login', 'welcome', 'hello', 'world',
    'computer', 'internet', 'secure', 'access', 'system', 'network',
    'home', 'test', 'guest', 'demo', 'temp', 'sample', 'default',
    'secret', 'private', 'public', 'master', 'super', 'power',
    'king', 'queen', 'prince', 'princess', 'star', 'angel', 'hero'
  ];

  const lowerPassword = password.toLowerCase();
  
  // Check if password contains any common words
  return commonWords.some(word => {
    if (lowerPassword.includes(word) && lowerPassword.length >= word.length) {
      // Check if the word is a significant part of the password
      return word.length >= 4;
    }
    return false;
  });
};
