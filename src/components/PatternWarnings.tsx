import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import type { PatternWarning } from '../types/password.types';

interface PatternWarningsProps {
  patterns: PatternWarning[];
}

export const PatternWarnings: React.FC<PatternWarningsProps> = ({ patterns }) => {
  if (patterns.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Pattern Analysis
        </h3>
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 
                      rounded-xl p-6 flex items-center gap-3">
          <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-green-800 dark:text-green-300">
              No weak patterns detected
            </p>
            <p className="text-sm text-green-600 dark:text-green-400">
              Your password doesn't contain common patterns or sequences
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="w-5 h-5" />;
      case 'medium':
        return <AlertCircle className="w-5 h-5" />;
      case 'low':
        return <Info className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getSeverityColors = (severity: string) => {
    switch (severity) {
      case 'high':
        return {
          bg: 'bg-red-50 dark:bg-red-900/20',
          border: 'border-red-200 dark:border-red-800',
          icon: 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
          title: 'text-red-800 dark:text-red-300',
          text: 'text-red-600 dark:text-red-400'
        };
      case 'medium':
        return {
          bg: 'bg-orange-50 dark:bg-orange-900/20',
          border: 'border-orange-200 dark:border-orange-800',
          icon: 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400',
          title: 'text-orange-800 dark:text-orange-300',
          text: 'text-orange-600 dark:text-orange-400'
        };
      case 'low':
        return {
          bg: 'bg-yellow-50 dark:bg-yellow-900/20',
          border: 'border-yellow-200 dark:border-yellow-800',
          icon: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400',
          title: 'text-yellow-800 dark:text-yellow-300',
          text: 'text-yellow-600 dark:text-yellow-400'
        };
      default:
        return {
          bg: 'bg-gray-50 dark:bg-gray-800',
          border: 'border-gray-200 dark:border-gray-700',
          icon: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400',
          title: 'text-gray-800 dark:text-gray-300',
          text: 'text-gray-600 dark:text-gray-400'
        };
    }
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Pattern Analysis
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Weak patterns detected in your password
      </p>
      
      <div className="space-y-3">
        {patterns.map((pattern, index) => {
          const colors = getSeverityColors(pattern.severity);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${colors.bg} border ${colors.border} rounded-xl p-4 
                         flex items-start gap-3 hover:shadow-md transition-shadow`}
            >
              <div className={`p-2 ${colors.icon} rounded-lg flex-shrink-0`}>
                {getSeverityIcon(pattern.severity)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-semibold ${colors.title} uppercase tracking-wider`}>
                    {pattern.severity} Risk
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {pattern.type}
                  </span>
                </div>
                <p className={`text-sm ${colors.text} font-medium`}>
                  {pattern.message}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
