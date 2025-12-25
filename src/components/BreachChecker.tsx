import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Loader } from 'lucide-react';
import { checkPasswordBreach, formatBreachCount } from '../utils/breachChecker';
import type { BreachCheckResult } from '../types/password.types';

interface BreachCheckerProps {
  password: string;
}

export const BreachChecker: React.FC<BreachCheckerProps> = ({ password }) => {
  const [result, setResult] = useState<BreachCheckResult>({
    isBreached: false,
    loading: false
  });
  const [hasChecked, setHasChecked] = useState(false);

  const handleCheck = async () => {
    if (!password) return;

    setResult({ isBreached: false, loading: true });
    setHasChecked(true);

    const checkResult = await checkPasswordBreach(password);
    setResult(checkResult);
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Data Breach Check
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Check if this password has been exposed in known data breaches
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 
                   border border-gray-200 dark:border-gray-700"
      >
        {!hasChecked ? (
          <div className="text-center">
            <div className="mb-4 inline-flex p-4 rounded-full bg-blue-100 dark:bg-blue-900/40">
              <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Check if your password has been compromised in data breaches using the 
              <span className="font-semibold"> Have I Been Pwned</span> database.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheck}
              disabled={!password || result.loading}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 
                       text-white font-semibold rounded-lg shadow-lg hover:shadow-xl 
                       transition-all duration-200 disabled:cursor-not-allowed
                       flex items-center gap-2 mx-auto"
            >
              {result.loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Check for Breaches
                </>
              )}
            </motion.button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
              🔒 Your password is hashed before checking (k-anonymity method)
            </p>
          </div>
        ) : result.loading ? (
          <div className="text-center py-8">
            <Loader className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
            <p className="text-gray-700 dark:text-gray-300">
              Checking against breach database...
            </p>
          </div>
        ) : result.error ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 
                     dark:border-yellow-800 rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-300">
                Check Failed
              </h4>
            </div>
            <p className="text-sm text-yellow-700 dark:text-yellow-400 mb-4">
              {result.error}
            </p>
            <button
              onClick={handleCheck}
              className="text-sm text-yellow-800 dark:text-yellow-300 font-medium 
                       hover:underline"
            >
              Try Again
            </button>
          </motion.div>
        ) : result.isBreached ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 
                     dark:border-red-800 rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-red-800 dark:text-red-300 text-lg">
                  Password Compromised!
                </h4>
                <p className="text-sm text-red-600 dark:text-red-400">
                  This password has been exposed in data breaches
                </p>
              </div>
            </div>
            <div className="bg-red-100 dark:bg-red-900/40 rounded-lg p-4 mb-4">
              <p className="text-red-800 dark:text-red-300 font-semibold mb-1">
                Times seen in breaches:
              </p>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                {formatBreachCount(result.count || 0)}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-red-700 dark:text-red-400 font-medium">
                ⚠️ What this means:
              </p>
              <ul className="text-sm text-red-600 dark:text-red-400 space-y-1 pl-4">
                <li>• This password is publicly known to hackers</li>
                <li>• It's vulnerable to automated attacks</li>
                <li>• Change it immediately on all accounts</li>
                <li>• Use a unique password for each account</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setHasChecked(false);
                setResult({ isBreached: false, loading: false });
              }}
              className="mt-4 text-sm text-red-800 dark:text-red-300 font-medium 
                       hover:underline"
            >
              Check Another Password
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-50 dark:bg-green-900/20 border border-green-200 
                     dark:border-green-800 rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
                <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-green-800 dark:text-green-300 text-lg">
                  Password Not Found in Breaches ✓
                </h4>
                <p className="text-sm text-green-600 dark:text-green-400">
                  This password hasn't been exposed in known data breaches
                </p>
              </div>
            </div>
            <div className="bg-green-100 dark:bg-green-900/40 rounded-lg p-4">
              <p className="text-sm text-green-700 dark:text-green-400">
                ✅ Good news! However, this doesn't guarantee complete security. 
                Always use strong, unique passwords for each account.
              </p>
            </div>
            <button
              onClick={() => {
                setHasChecked(false);
                setResult({ isBreached: false, loading: false });
              }}
              className="mt-4 text-sm text-green-800 dark:text-green-300 font-medium 
                       hover:underline"
            >
              Check Another Password
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
