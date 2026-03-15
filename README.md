# AI Agent Platforms Comparison 2026

A beautiful, responsive React landing page comparing three leading AI agent frameworks: **Crew AI**, **AutoGen**, and **LangGraph**.

## Features

- 🎨 Dark theme with glassmorphism design
- ✨ Smooth scroll animations powered by Framer Motion
- 📱 Fully responsive across all devices
- 📊 Comprehensive comparison data: GitHub stars, pricing, key features, and funding
- ⚡ Built with React + Vite for optimal performance

## Platform Comparison

### Crew AI
- **GitHub Stars:** 45,545
- **Pricing:** Free (50 exec/mo) • Pro $25/mo • Enterprise (custom)
- **Funding:** $18M Series A (October 2024)
- **Highlights:** 5.76x faster than LangGraph, standalone framework, 100K+ certified developers

### AutoGen (Microsoft)
- **GitHub Stars:** 55,345
- **Pricing:** Free / Open Source
- **Funding:** Microsoft Research backed
- **Highlights:** Multi-agent framework, AutoGen Studio GUI, cross-language support

### LangGraph (LangChain)
- **GitHub Stars:** 25,922
- **Pricing:** Free (5k traces) • Plus $39/seat • Enterprise (custom)
- **Funding:** LangChain Series A $200M+ valuation (Sequoia, April 2023)
- **Highlights:** Low-level orchestration, LangSmith debugging, durable execution

## Tech Stack

- **React 19** - UI library
- **Vite 7** - Build tool and dev server
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **CSS3** - Styling with glassmorphism effects

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development

The app runs on `http://localhost:5173` by default.

## Project Structure

```
ai-agent-comparison/
├── src/
│   ├── App.jsx          # Main component with platform data
│   ├── App.css          # Component styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## Data Sources

All platform data is sourced from:
- Official GitHub repositories
- Company announcements and funding news
- Official documentation and pricing pages
- Research conducted March 2026

## License

ISC

## Author

Built as part of the AI Platform Comparison research initiative.
