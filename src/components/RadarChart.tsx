import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  type ChartOptions
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import type { RadarData } from '../types/password.types';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface RadarChartProps {
  data: RadarData;
  isDark: boolean;
}

export const RadarChart: React.FC<RadarChartProps> = ({ data, isDark }) => {
  const chartData = {
    labels: [
      'Length',
      'Complexity',
      'Randomness',
      'Unpredictability',
      'Variety',
      'Overall Security'
    ],
    datasets: [
      {
        label: 'Security Metrics',
        data: [
          data.length,
          data.complexity,
          data.randomness,
          data.unpredictability,
          data.variety,
          data.overallSecurity
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(59, 130, 246)',
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const options: ChartOptions<'radar'> = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: isDark ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        titleColor: isDark ? '#fff' : '#000',
        bodyColor: isDark ? '#fff' : '#000',
        borderColor: isDark ? 'rgba(75, 85, 99, 0.5)' : 'rgba(209, 213, 219, 0.5)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `Score: ${context.parsed.r}/100`;
          }
        }
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        min: 0,
        ticks: {
          stepSize: 20,
          color: isDark ? 'rgba(156, 163, 175, 0.8)' : 'rgba(107, 114, 128, 0.8)',
          backdropColor: 'transparent',
          font: {
            size: 10
          }
        },
        grid: {
          color: isDark ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.5)',
          circular: true
        },
        pointLabels: {
          color: isDark ? 'rgba(209, 213, 219, 0.9)' : 'rgba(55, 65, 81, 0.9)',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 10
        },
        angleLines: {
          color: isDark ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.5)'
        }
      }
    }
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Security Analysis Radar
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Visual representation of password security across multiple dimensions
      </p>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8
                   border border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-md mx-auto">
          <Radar data={chartData} options={options} />
        </div>
        
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(data).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="text-center p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
            >
              <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {value}
                <span className="text-sm text-gray-400">/100</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
