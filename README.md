# PassVortex 🔐

An advanced password strength checker built with React 18, TypeScript, and modern web technologies. Analyze password security with real-time feedback, pattern detection, breach checking, and more.

![PassVortex](https://img.shields.io/badge/PassVortex-v1.0.0-blue)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

**Developer:** [Sanad.CodeX](https://github.com/SanadCodeX)

## 🚀 Features

### Core Analysis
- **Real-time Password Analysis** - Instant feedback as you type
- **Security Score (0-100)** - Comprehensive strength rating
- **Strength Classification** - Very Weak, Weak, Medium, Strong, Very Strong
- **Entropy Calculation** - Measures password randomness in bits

### Detailed Metrics
- **Character Analysis**
  - Length verification
  - Uppercase/lowercase detection
  - Number inclusion
  - Special character usage
- **Pattern Detection**
  - Repetition patterns (aaa, 111)
  - Sequential patterns (abc, 123)
  - Keyboard patterns (qwerty, asdf)
  - Dictionary words
  - Common passwords
  - Date patterns

### Security Features
- **Crack Time Simulation**
  - Normal computer (100 attempts/sec)
  - Powerful GPU (100 billion attempts/sec)
  - Botnet (1 trillion attempts/sec)
- **Breach Checking** - Have I Been Pwned integration with k-anonymity
- **6-Axis Radar Chart** - Visual security analysis
  - Length
  - Complexity
  - Randomness
  - Unpredictability
  - Variety
  - Overall Security

### Additional Tools
- **Password Generator**
  - Customizable length (8-128 characters)
  - Character type selection
  - Avoid ambiguous characters option
  - One-click copy
- **Improvement Suggestions** - Smart recommendations to strengthen passwords
- **Dark/Light Mode** - Theme preference with system detection
- **Privacy-First Design** - All analysis performed locally

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **zxcvbn** - Password strength estimation
- **Chart.js** - Data visualization
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **CryptoJS** - SHA-1 hashing for breach checks

## 📦 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git**

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/YourUsername/passvortex.git
cd passvortex
```

2. **Enable PowerShell Script Execution (Windows users only)**
   
   If you're on Windows and encounter script execution errors when running npm commands, you need to enable script execution:
   
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
   
   **What does this command do?**
   - `Set-ExecutionPolicy`: Changes PowerShell's script execution policy
   - `-ExecutionPolicy RemoteSigned`: Allows local scripts to run, requires remote scripts to be signed
   - `-Scope CurrentUser`: Applies only to your user account (doesn't require admin rights)
   
   This is safe and necessary because npm uses PowerShell scripts (npm.ps1) to run commands on Windows.

3. **Install dependencies**
```bash
npm install
```

4. **Start development server**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── PasswordInput.tsx
│   ├── StrengthMeter.tsx
│   ├── DetailsCards.tsx
│   ├── CrackTimeTable.tsx
│   ├── RadarChart.tsx
│   ├── PatternWarnings.tsx
│   ├── PasswordGenerator.tsx
│   ├── BreachChecker.tsx
│   ├── Suggestions.tsx
│   └── ThemeToggle.tsx
├── utils/              # Utility functions
│   ├── passwordAnalyzer.ts
│   ├── crackTimeCalculator.ts
│   ├── patternDetector.ts
│   └── breachChecker.ts
├── types/              # TypeScript type definitions
│   └── password.types.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🔐 Security & Privacy

### Local Processing
- All password analysis is performed **locally in your browser**
- No passwords are sent to any server
- No data is stored or logged

### Breach Checking
- Uses Have I Been Pwned API with **k-anonymity model**
- Only first 5 characters of SHA-1 hash are sent
- Full password never leaves your device
- Response contains hash ranges for matching

## 🎨 Features Showcase

### Password Analysis
- 0-100 security score with color-coded feedback
- Real-time strength meter with animated progress
- Detailed character composition breakdown
- Entropy calculation showing randomness level

### Pattern Detection
- Identifies 6 types of weak patterns
- Severity levels: Low, Medium, High
- Specific warnings with actionable feedback

### Crack Time Estimation
- Three attack scenarios with realistic speeds
- Human-readable time formats
- Color-coded severity indicators

### Visual Analytics
- Interactive radar chart
- 6-dimensional security analysis
- Responsive design for all devices

### Password Generator
- Customizable character sets
- Length slider (8-128 characters)
- Option to avoid ambiguous characters
- Instant copy to clipboard

## 📊 Password Scoring Algorithm

The security score (0-100) is calculated based on:
- **Length (30 points)** - Longer passwords are exponentially stronger
- **Character Variety (25 points)** - Mix of character types
- **Entropy (25 points)** - Randomness and unpredictability
- **zxcvbn Score (20 points)** - Advanced pattern analysis
- **Pattern Penalties (-30 points max)** - Deductions for weak patterns

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 📝 Best Practices

### Creating Strong Passwords
1. Use at least 12-16 characters
2. Mix uppercase, lowercase, numbers, and symbols
3. Avoid dictionary words and personal information
4. Don't use sequential or repetitive patterns
5. Use unique passwords for each account
6. Consider using a password manager

### Security Tips
- Enable two-factor authentication
- Change passwords if a breach is detected
- Don't share passwords via insecure channels
- Update passwords for sensitive accounts regularly

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👨‍💻 Developer

**Sanad.CodeX**
- GitHub: [@SanadCodeX](https://github.com/SanadCodeX)

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

Copyright (c) 2025 Sanad.CodeX

## 🙏 Acknowledgments

- [zxcvbn](https://github.com/dropbox/zxcvbn) - Password strength estimation
- [Have I Been Pwned](https://haveibeenpwned.com/) - Breach data API
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library

## 📧 Contact

For questions, feedback, or support:
- **GitHub Issues**: [Create an issue](https://github.com/YourUsername/passvortex/issues)
- **Developer**: Sanad.CodeX

---

<div align="center">

**Built with ❤️ by Sanad.CodeX**

*PassVortex - Your Password Security Guardian*

[⭐ Star this repo](https://github.com/YourUsername/passvortex) | [🐛 Report Bug](https://github.com/YourUsername/passvortex/issues) | [✨ Request Feature](https://github.com/YourUsername/passvortex/issues)

</div>
