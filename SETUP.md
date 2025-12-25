# SecurePass Analyzer - Setup Guide

## Quick Start

Follow these steps to get the application running:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React 18
- TypeScript
- Vite
- Tailwind CSS
- zxcvbn
- Chart.js
- Framer Motion
- Lucide React
- CryptoJS

### 2. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### 4. Preview Production Build

```bash
npm run preview
```

## Project Features Checklist

✅ **Password Input**
- Real-time analysis
- Show/hide password toggle
- Clear button
- Privacy notice

✅ **Strength Meter**
- Animated progress bar (0-100)
- Color-coded strength levels
- Large score display
- Animated icons

✅ **Details Cards**
- Length indicator
- Character type checks (uppercase, lowercase, numbers, special)
- Entropy calculation
- Visual status indicators

✅ **Crack Time Table**
- Normal computer estimation
- GPU attack estimation
- Botnet attack estimation
- Human-readable time formats

✅ **Radar Chart**
- 6-axis analysis
- Interactive visualization
- Dark/light mode support
- Detailed metrics breakdown

✅ **Pattern Warnings**
- Repetition detection
- Sequence detection
- Dictionary word detection
- Keyboard pattern detection
- Date pattern detection
- Severity levels

✅ **Password Generator**
- Length slider (8-128)
- Character type options
- Avoid ambiguous characters
- One-click copy
- Collapsible settings

✅ **Breach Checker**
- Have I Been Pwned integration
- K-anonymity privacy protection
- Breach count display
- Visual status indicators

✅ **Suggestions**
- Dynamic recommendations
- Contextual tips
- Actionable improvements

✅ **Theme Toggle**
- Dark/light mode
- System preference detection
- Persistent theme storage
- Smooth transitions

✅ **UI/UX Features**
- Responsive design (mobile, tablet, desktop)
- Smooth animations
- Gradient backgrounds
- Glassmorphism effects
- Info modal
- Privacy-first messaging

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| TypeScript | 5.2.2 | Type safety |
| Vite | 5.0.8 | Build tool |
| Tailwind CSS | 3.4.0 | Styling |
| zxcvbn | 4.4.2 | Password analysis |
| Chart.js | 4.4.1 | Data visualization |
| Framer Motion | 10.18.0 | Animations |
| Lucide React | 0.303.0 | Icons |
| CryptoJS | 4.2.0 | Hashing |

## File Structure

```
password-cheak/
├── src/
│   ├── components/          # All React components
│   │   ├── PasswordInput.tsx
│   │   ├── StrengthMeter.tsx
│   │   ├── DetailsCards.tsx
│   │   ├── CrackTimeTable.tsx
│   │   ├── RadarChart.tsx
│   │   ├── PatternWarnings.tsx
│   │   ├── PasswordGenerator.tsx
│   │   ├── BreachChecker.tsx
│   │   ├── Suggestions.tsx
│   │   └── ThemeToggle.tsx
│   ├── utils/               # Utility functions
│   │   ├── passwordAnalyzer.ts
│   │   ├── crackTimeCalculator.ts
│   │   ├── patternDetector.ts
│   │   └── breachChecker.ts
│   ├── types/               # TypeScript definitions
│   │   └── password.types.ts
│   ├── App.tsx              # Main component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite types
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
├── tailwind.config.js       # Tailwind config
├── postcss.config.js        # PostCSS config
├── eslint.config.js         # ESLint config
└── README.md                # Documentation
```

## Key Features Explained

### 1. Password Analysis
- Uses zxcvbn library for advanced pattern matching
- Calculates entropy based on character pool size
- Assigns 0-100 score based on multiple factors
- Provides strength classification

### 2. Crack Time Calculation
- Simulates three attack scenarios
- Calculates based on entropy and attack speed
- Formats time in human-readable units
- Color-codes severity levels

### 3. Pattern Detection
- Checks for 6 types of weak patterns
- Uses regex and string matching
- Assigns severity levels (low, medium, high)
- Provides specific warnings

### 4. Breach Checking
- Integrates with Have I Been Pwned API
- Uses k-anonymity (only sends 5 chars of hash)
- SHA-1 hashing with CryptoJS
- Shows breach count if found

### 5. Password Generation
- Ensures at least one character from each selected type
- Shuffles result for randomness
- Option to exclude ambiguous characters
- Validates selections

## Performance Optimizations

- **useMemo** for password analysis (prevents unnecessary recalculations)
- **Debouncing** on password input
- **Code splitting** with React.lazy (if needed)
- **Optimized re-renders** with proper component structure
- **Efficient animations** with Framer Motion

## Security Considerations

1. **Client-side only** - No server communication for password analysis
2. **K-anonymity** - Partial hash sharing for breach checks
3. **No storage** - Passwords never saved to localStorage/cookies
4. **No logging** - No console logs in production
5. **SHA-1 hashing** - Industry standard for HIBP API

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Modern JavaScript features used:
- ES2020+ syntax
- Optional chaining
- Nullish coalescing
- Array methods (filter, map, reduce)

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- --port 3001
```

### TypeScript errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf dist node_modules/.vite
npm run build
```

## Development Tips

1. **Hot Module Replacement (HMR)** - Changes reflect instantly
2. **TypeScript checking** - Errors shown in terminal and editor
3. **Tailwind IntelliSense** - Install VS Code extension
4. **React DevTools** - Browser extension for debugging

## Production Deployment

### Build
```bash
npm run build
```

### Preview locally
```bash
npm run preview
```

### Deploy to Vercel/Netlify
1. Connect repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

### Deploy to GitHub Pages
```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## Future Enhancements (Optional)

- [ ] PWA support for offline use
- [ ] Password history (with encryption)
- [ ] Export analysis as PDF
- [ ] Multiple language support (i18n)
- [ ] Password comparison tool
- [ ] Custom pattern rules
- [ ] Accessibility improvements
- [ ] Unit tests with Vitest
- [ ] E2E tests with Playwright

## Support

For issues or questions:
1. Check the README.md
2. Review the code comments
3. Open an issue on GitHub

## License

MIT License - Free to use and modify

---

**Ready to use! Run `npm install` then `npm run dev` to start.**
