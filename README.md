# HealthApp

A modern, privacy-first health assessment application built with React 19, TypeScript, Vite 6, and Tailwind CSS. Calculate your BMI and assess your diabetes risk with evidence-based algorithms.

## Features

- **BMI Calculator** - Accurate Body Mass Index calculation with category breakdown and healthy weight ranges
- **Diabetes Risk Assessment** - Evidence-based risk evaluation using BMI, blood pressure, and lifestyle factors
- **Privacy-First** - All data stored locally in your browser, no server required
- **Modern Stack** - React 19, TypeScript, Vite 6, Tailwind CSS, Zustand
- **Accessible** - WCAG 2.1 AA compliant with proper ARIA attributes
- **Responsive** - Works seamlessly on mobile, tablet, and desktop
- **Tested** - Unit tests with Vitest, E2E tests with Playwright

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3.4
- **State Management**: Zustand 5 with persistence
- **Forms**: React Hook Form 7 + Zod validation
- **Icons**: Lucide React
- **Date Utils**: date-fns 4
- **Testing**: Vitest + React Testing Library + Playwright
- **Linting**: ESLint 9 + TypeScript ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/AvishakeAdhikary/HealthApp.git
cd HealthApp

# Install dependencies
npm ci

# Start development server
npm run dev
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run preview      # Preview production build

# Building
npm run build        # Production build
npm run typecheck    # TypeScript type checking

# Testing
npm run test         # Run tests in watch mode
npm run test:run     # Run tests once
npm run test:coverage # Run tests with coverage
npm run test:ui      # Open Vitest UI
npm run e2e          # Run Playwright E2E tests
npm run e2e:ui       # Open Playwright UI

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run format:check # Check formatting
```

## Project Structure

```
src/
├── Components/
│   ├── ui/           # Reusable UI components (Button, Input, Card, etc.)
│   ├── forms/        # Form components (PersonalInfoForm, HealthMetricsForm)
│   ├── feedback/     # Result display components (BMIResult, DiabetesRiskResult)
│   └── layout/       # Layout components (Header, Footer)
├── Pages/            # Page components (LandingPage, LoginPage, DashboardPage)
├── Store/            # Zustand store (useHealthStore)
├── Schemas/          # Zod validation schemas
├── Types/            # TypeScript type definitions
├── Utils/            # Utility functions (calculations, cn)
├── Constants/        # Application constants
├── Hooks/            # Custom React hooks
├── test/             # Test setup and utilities
└── main.tsx          # Application entry point
```

## Health Assessment Algorithm

### BMI Calculation
```
BMI = weight (kg) / (height (m))²
```

Categories:
- < 16.0: Severe Thinness
- 16.0 - 16.9: Moderate Thinness
- 17.0 - 18.4: Mild Thinness
- 18.5 - 24.9: Normal Weight
- 25.0 - 29.9: Overweight
- 30.0 - 34.9: Obese Class I
- 35.0 - 39.9: Obese Class II
- ≥ 40.0: Obese Class III

### Diabetes Risk Factors
Each factor has a weighted score:
- Smoking: 2x
- Sedentary Lifestyle: 2x
- Chronic Pain: 1.5x
- High Blood Pressure (>130 mmHg): 2.5x
- Overweight (BMI > 24.9): 2x
- Obesity (BMI ≥ 30): 3x

Risk Levels:
- **Low** (< 30% weighted score): Maintain healthy lifestyle
- **Moderate** (30-60%): Consult healthcare provider
- **High** (> 60%): Seek medical evaluation promptly

## Deployment

### GitHub Pages

The app is configured for deployment to GitHub Pages at `https://avishakeadhikary.github.io/HealthApp/`.

1. Push to `main` branch
2. GitHub Actions workflow runs CI/CD pipeline
3. On successful build and tests, deploys to GitHub Pages

### Manual Build

```bash
npm run build
# Output in ./dist directory
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Disclaimer

This application is for informational purposes only and does not constitute medical advice. The risk calculations are based on common risk factors and should not replace professional medical evaluation. Please consult a healthcare provider for personalized medical advice.