import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Copy, Check, Settings } from 'lucide-react';
import type { GeneratorOptions } from '../types/password.types';

interface PasswordGeneratorProps {
  onPasswordGenerated: (password: string) => void;
}

export const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({ onPasswordGenerated }) => {
  const [options, setOptions] = useState<GeneratorOptions>({
    length: 16,
    useUppercase: true,
    useLowercase: true,
    useNumbers: true,
    useSpecialChars: true,
    avoidAmbiguous: false
  });

  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const generatePassword = () => {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const ambiguous = 'il1Lo0O';

    let charset = '';
    let password = '';
    const requiredChars: string[] = [];

    // Build charset
    if (options.useLowercase) {
      charset += lowercase;
      requiredChars.push(lowercase[Math.floor(Math.random() * lowercase.length)]);
    }
    if (options.useUppercase) {
      charset += uppercase;
      requiredChars.push(uppercase[Math.floor(Math.random() * uppercase.length)]);
    }
    if (options.useNumbers) {
      charset += numbers;
      requiredChars.push(numbers[Math.floor(Math.random() * numbers.length)]);
    }
    if (options.useSpecialChars) {
      charset += special;
      requiredChars.push(special[Math.floor(Math.random() * special.length)]);
    }

    if (charset === '') {
      charset = lowercase + uppercase + numbers + special;
    }

    // Remove ambiguous characters if option is enabled
    if (options.avoidAmbiguous) {
      charset = charset.split('').filter(char => !ambiguous.includes(char)).join('');
    }

    // Add required characters first
    password = requiredChars.join('');

    // Fill remaining length with random characters
    for (let i = password.length; i < options.length; i++) {
      password += charset[Math.floor(Math.random() * charset.length)];
    }

    // Shuffle password
    password = password.split('').sort(() => Math.random() - 0.5).join('');

    setGeneratedPassword(password);
    onPasswordGenerated(password);
  };

  const copyToClipboard = async () => {
    if (generatedPassword) {
      await navigator.clipboard.writeText(generatedPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const updateOption = (key: keyof GeneratorOptions, value: any) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Password Generator
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Create a strong, random password
          </p>
        </div>
        <button
          onClick={() => setShowOptions(!showOptions)}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 
                   dark:hover:bg-gray-600 transition-colors"
          title="Toggle options"
        >
          <Settings className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 
                   border border-gray-200 dark:border-gray-700"
      >
        {/* Generated Password Display */}
        {generatedPassword && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg
                     border border-gray-200 dark:border-gray-600"
          >
            <div className="flex items-center justify-between gap-3">
              <code className="text-lg font-mono text-gray-900 dark:text-white break-all flex-1">
                {generatedPassword}
              </code>
              <button
                onClick={copyToClipboard}
                className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white
                         transition-colors flex-shrink-0"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Options */}
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 space-y-4"
          >
            {/* Length Slider */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Length: {options.length}
                </label>
              </div>
              <input
                type="range"
                min="8"
                max="128"
                value={options.length}
                onChange={(e) => updateOption('length', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none 
                         cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>8</span>
                <span>128</span>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.useUppercase}
                  onChange={(e) => updateOption('useUppercase', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
                           focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 
                           dark:border-gray-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 
                               dark:group-hover:text-white transition-colors">
                  Uppercase (A-Z)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.useLowercase}
                  onChange={(e) => updateOption('useLowercase', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
                           focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 
                           dark:border-gray-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 
                               dark:group-hover:text-white transition-colors">
                  Lowercase (a-z)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.useNumbers}
                  onChange={(e) => updateOption('useNumbers', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
                           focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 
                           dark:border-gray-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 
                               dark:group-hover:text-white transition-colors">
                  Numbers (0-9)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.useSpecialChars}
                  onChange={(e) => updateOption('useSpecialChars', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
                           focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 
                           dark:border-gray-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 
                               dark:group-hover:text-white transition-colors">
                  Special (!@#$%...)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group md:col-span-2">
                <input
                  type="checkbox"
                  checked={options.avoidAmbiguous}
                  onChange={(e) => updateOption('avoidAmbiguous', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
                           focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 
                           dark:border-gray-600 cursor-pointer"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 
                               dark:group-hover:text-white transition-colors">
                  Avoid Ambiguous Characters (0, O, l, 1, I)
                </span>
              </label>
            </div>
          </motion.div>
        )}

        {/* Generate Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={generatePassword}
          className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 
                   hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-lg
                   shadow-lg hover:shadow-xl transition-all duration-200 
                   flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Generate Password
        </motion.button>
      </motion.div>
    </div>
  );
};
