import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, ShieldX, AlertTriangle } from 'lucide-react';
import type { PasswordAnalysis } from '../types/password.types';

interface StrengthMeterProps {
  analysis: PasswordAnalysis;
}

export const StrengthMeter: React.FC<StrengthMeterProps> = ({ analysis }) => {
  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'very-strong':
        return 'from-emerald-500 to-green-500';
      case 'strong':
        return 'from-green-500 to-lime-500';
      case 'medium':
        return 'from-yellow-500 to-amber-500';
      case 'weak':
        return 'from-orange-500 to-red-500';
      case 'very-weak':
        return 'from-red-600 to-red-700';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getStrengthText = (strength: string) => {
    switch (strength) {
      case 'very-strong':
        return 'Very Strong';
      case 'strong':
        return 'Strong';
      case 'medium':
        return 'Medium';
      case 'weak':
        return 'Weak';
      case 'very-weak':
        return 'Very Weak';
      default:
        return 'Unknown';
    }
  };

  const getStrengthIcon = (strength: string) => {
    const iconClass = "w-12 h-12";
    switch (strength) {
      case 'very-strong':
        return <ShieldCheck className={iconClass} />;
      case 'strong':
        return <Shield className={iconClass} />;
      case 'medium':
        return <ShieldAlert className={iconClass} />;
      case 'weak':
        return <ShieldX className={iconClass} />;
      case 'very-weak':
        return <AlertTriangle className={iconClass} />;
      default:
        return <Shield className={iconClass} />;
    }
  };

  const getTextColor = (strength: string) => {
    switch (strength) {
      case 'very-strong':
        return 'text-emerald-600 dark:text-emerald-400';
      case 'strong':
        return 'text-green-600 dark:text-green-400';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'weak':
        return 'text-orange-600 dark:text-orange-400';
      case 'very-weak':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 
                 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <motion.div
            key={analysis.strength}
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className={`${getTextColor(analysis.strength)}`}
          >
            {getStrengthIcon(analysis.strength)}
          </motion.div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              Password Strength
            </h3>
            <motion.p
              key={analysis.strength}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`text-3xl font-bold ${getTextColor(analysis.strength)}`}
            >
              {getStrengthText(analysis.strength)}
            </motion.p>
          </div>
        </div>

        <div className="text-right">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Security Score
          </h3>
          <motion.p
            key={analysis.score}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={`text-5xl font-bold ${getTextColor(analysis.strength)}`}
          >
            {analysis.score}
            <span className="text-2xl text-gray-400">/100</span>
          </motion.p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${analysis.score}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full bg-gradient-to-r ${getStrengthColor(analysis.strength)} 
                       relative overflow-hidden`}
          >
            {/* Animated shine effect */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.div>
        </div>
        
        {/* Score markers */}
        <div className="flex justify-between mt-2 px-1">
          <span className="text-xs text-gray-400">0</span>
          <span className="text-xs text-gray-400">25</span>
          <span className="text-xs text-gray-400">50</span>
          <span className="text-xs text-gray-400">75</span>
          <span className="text-xs text-gray-400">100</span>
        </div>
      </div>
    </motion.div>
  );
};
