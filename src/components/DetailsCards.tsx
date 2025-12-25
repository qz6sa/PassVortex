import React from 'react';
import { motion } from 'framer-motion';
import { 
  Hash, 
  CheckCircle, 
  XCircle, 
  Type, 
  Binary, 
  Sparkles 
} from 'lucide-react';
import type { PasswordAnalysis } from '../types/password.types';

interface DetailsCardsProps {
  analysis: PasswordAnalysis;
}

export const DetailsCards: React.FC<DetailsCardsProps> = ({ analysis }) => {
  const details = [
    {
      icon: Hash,
      label: 'Length',
      value: `${analysis.length} characters`,
      status: analysis.length >= 12 ? 'good' : analysis.length >= 8 ? 'medium' : 'bad',
      color: 'blue'
    },
    {
      icon: Type,
      label: 'Uppercase',
      value: analysis.hasUppercase ? 'Yes' : 'No',
      status: analysis.hasUppercase ? 'good' : 'bad',
      color: 'purple'
    },
    {
      icon: Type,
      label: 'Lowercase',
      value: analysis.hasLowercase ? 'Yes' : 'No',
      status: analysis.hasLowercase ? 'good' : 'bad',
      color: 'indigo'
    },
    {
      icon: Binary,
      label: 'Numbers',
      value: analysis.hasNumbers ? 'Yes' : 'No',
      status: analysis.hasNumbers ? 'good' : 'bad',
      color: 'green'
    },
    {
      icon: Sparkles,
      label: 'Special Characters',
      value: analysis.hasSpecialChars ? 'Yes' : 'No',
      status: analysis.hasSpecialChars ? 'good' : 'bad',
      color: 'orange'
    },
    {
      icon: Hash,
      label: 'Entropy',
      value: `${analysis.entropy.toFixed(1)} bits`,
      status: analysis.entropy >= 60 ? 'good' : analysis.entropy >= 40 ? 'medium' : 'bad',
      color: 'pink'
    }
  ];

  const getStatusIcon = (status: string) => {
    if (status === 'good') {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    } else if (status === 'medium') {
      return <CheckCircle className="w-5 h-5 text-yellow-500" />;
    } else {
      return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
      purple: 'from-purple-500/10 to-purple-600/10 border-purple-500/20',
      indigo: 'from-indigo-500/10 to-indigo-600/10 border-indigo-500/20',
      green: 'from-green-500/10 to-green-600/10 border-green-500/20',
      orange: 'from-orange-500/10 to-orange-600/10 border-orange-500/20',
      pink: 'from-pink-500/10 to-pink-600/10 border-pink-500/20',
    };
    return colors[color] || colors.blue;
  };

  const getIconColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-500',
      purple: 'text-purple-500',
      indigo: 'text-indigo-500',
      green: 'text-green-500',
      orange: 'text-orange-500',
      pink: 'text-pink-500',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Password Details
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {details.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-gradient-to-br ${getColorClasses(detail.color)}
                         backdrop-blur-sm rounded-xl p-6 border
                         hover:shadow-lg transition-all duration-300
                         group cursor-default`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 
                              ${getIconColorClasses(detail.color)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="transform group-hover:scale-110 transition-transform">
                  {getStatusIcon(detail.status)}
                </div>
              </div>
              
              <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                {detail.label}
              </h4>
              
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {detail.value}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
