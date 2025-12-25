import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Cpu, Network } from 'lucide-react';
import type { PasswordAnalysis } from '../types/password.types';
import { getCrackTimeSeverityColor } from '../utils/crackTimeCalculator';

interface CrackTimeTableProps {
  analysis: PasswordAnalysis;
}

export const CrackTimeTable: React.FC<CrackTimeTableProps> = ({ analysis }) => {
  const crackMethods = [
    {
      icon: Monitor,
      name: 'Normal Computer',
      description: '100 attempts/second',
      time: analysis.crackTimes.normalComputer,
      color: 'text-blue-500'
    },
    {
      icon: Cpu,
      name: 'Powerful GPU',
      description: '100 billion attempts/second',
      time: analysis.crackTimes.powerfulGPU,
      color: 'text-purple-500'
    },
    {
      icon: Network,
      name: 'Botnet',
      description: '1 trillion attempts/second',
      time: analysis.crackTimes.botnet,
      color: 'text-red-500'
    }
  ];

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Crack Time Simulation
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Estimated time to crack using different attack methods
      </p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden
                   border border-gray-200 dark:border-gray-700"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Attack Method
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Speed
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Time to Crack
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {crackMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.tr
                    key={method.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700 ${method.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {method.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {method.description}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <motion.div
                        key={method.time.display}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`text-sm font-bold ${getCrackTimeSeverityColor(method.time.severity)}`}
                      >
                        {method.time.display}
                      </motion.div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            <span className="font-semibold">Note:</span> These are theoretical estimates. 
            Real-world crack times may vary based on password storage methods (hashing, salting).
          </p>
        </div>
      </motion.div>
    </div>
  );
};
