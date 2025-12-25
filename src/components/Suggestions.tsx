import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, CheckCircle } from 'lucide-react';

interface SuggestionsProps {
  suggestions: string[];
}

export const Suggestions: React.FC<SuggestionsProps> = ({ suggestions }) => {
  if (suggestions.length === 0 || (suggestions.length === 1 && suggestions[0] === 'Enter a password to begin analysis')) {
    return null;
  }

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Improvement Suggestions
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Tips to make your password stronger
      </p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 
                   border border-blue-200 dark:border-blue-800 rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h4 className="font-semibold text-blue-900 dark:text-blue-300">
            Recommended Improvements
          </h4>
        </div>
        
        <ul className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-3 group"
            >
              <div className="mt-0.5 p-1 rounded-full bg-blue-100 dark:bg-blue-900/40 
                            group-hover:bg-blue-200 dark:group-hover:bg-blue-900/60 transition-colors">
                <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                {suggestion}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-blue-200 dark:border-blue-800">
          <p className="text-xs text-blue-700 dark:text-blue-400">
            💡 <span className="font-semibold">Pro Tip:</span> Use a password manager to generate 
            and store complex, unique passwords for each account.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
