import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Shield, Info, X } from 'lucide-react';
import { PasswordInput } from './components/PasswordInput';
import { StrengthMeter } from './components/StrengthMeter';
import { DetailsCards } from './components/DetailsCards';
import { CrackTimeTable } from './components/CrackTimeTable';
import { RadarChart } from './components/RadarChart';
import { PatternWarnings } from './components/PatternWarnings';
import { Suggestions } from './components/Suggestions';
import { PasswordGenerator } from './components/PasswordGenerator';
import { BreachChecker } from './components/BreachChecker';
import { ThemeToggle } from './components/ThemeToggle';
import { analyzePassword } from './utils/passwordAnalyzer';
import type { Theme } from './types/password.types';

function App() {
  const [password, setPassword] = useState('');
  const [theme, setTheme] = useState<Theme>('dark');
  const [showInfo, setShowInfo] = useState(false);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Debounced password analysis
  const analysis = useMemo(() => {
    return analyzePassword(password);
  }, [password]);

  const handlePasswordChange = (newPassword: string) => {
    setPassword(newPassword);
  };

  const handleClear = () => {
    setPassword('');
  };

  const handlePasswordGenerated = (generatedPassword: string) => {
    setPassword(generatedPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
                  dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <ThemeToggle isDark={theme === 'dark'} onToggle={toggleTheme} />

      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 
                             dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  PassVortex
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Advanced Password Strength Checker
                </p>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowInfo(true)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 
                       dark:hover:bg-gray-600 transition-colors"
              title="About & Help"
            >
              <Info className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PasswordInput
          password={password}
          onChange={handlePasswordChange}
          onClear={handleClear}
        />

        {password && (
          <>
            <StrengthMeter analysis={analysis} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <DetailsCards analysis={analysis} />
                <PatternWarnings patterns={analysis.patterns} />
                <Suggestions suggestions={analysis.suggestions} />
              </div>
              
              <div>
                <CrackTimeTable analysis={analysis} />
                <RadarChart data={analysis.radarData} isDark={theme === 'dark'} />
              </div>
            </div>

            <BreachChecker password={password} />
          </>
        )}

        <PasswordGenerator onPasswordGenerated={handlePasswordGenerated} />

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            <p className="mb-2">
              <span className="font-semibold">🔒 Privacy First:</span> All password analysis 
              is performed locally in your browser. No data is sent to any server.
            </p>
            <p className="text-xs">
              Built with React, TypeScript, Tailwind CSS, and zxcvbn • 
              Breach data from Have I Been Pwned
            </p>
          </div>
        </footer>
      </main>

      {/* Info Modal */}
      {showInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowInfo(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full 
                     max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700"
          >
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 
                          dark:border-gray-700 p-6 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Info className="w-6 h-6 text-blue-500" />
                About SecurePass Analyzer
              </h2>
              <button
                onClick={() => setShowInfo(false)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <section>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  How It Works
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  SecurePass Analyzer uses advanced algorithms to evaluate password strength 
                  based on multiple factors including length, character variety, entropy, 
                  pattern detection, and known breach databases. All analysis is performed 
                  locally in your browser for maximum privacy.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Real-time Analysis:</strong> Instant feedback as you type</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Entropy Calculation:</strong> Measures password randomness in bits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Pattern Detection:</strong> Identifies weak patterns and sequences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Crack Time Simulation:</strong> Estimates time to break using various methods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Breach Checking:</strong> Uses Have I Been Pwned API with k-anonymity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span><strong>Password Generator:</strong> Create strong, random passwords</span>
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Security Tips
                </h3>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Use at least 12-16 characters for strong passwords</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Mix uppercase, lowercase, numbers, and special characters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Avoid personal information, dictionary words, and common patterns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Use unique passwords for each account</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Consider using a password manager</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Enable two-factor authentication when available</span>
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Technical Terms
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-gray-900 dark:text-white">Entropy</dt>
                    <dd className="text-gray-700 dark:text-gray-300 mt-1">
                      A measure of password randomness in bits. Higher entropy means more 
                      possible combinations and stronger security.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900 dark:text-white">Brute Force Attack</dt>
                    <dd className="text-gray-700 dark:text-gray-300 mt-1">
                      A method where an attacker tries every possible combination until 
                      finding the correct password.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900 dark:text-white">K-Anonymity</dt>
                    <dd className="text-gray-700 dark:text-gray-300 mt-1">
                      A privacy technique where only a portion of your password hash is sent 
                      for breach checking, preventing exposure of the full password.
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Note:</strong> This tool is for educational purposes. While it provides 
                  accurate security analysis, always follow your organization's password policies 
                  and security best practices.
                </p>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
