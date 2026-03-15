import { motion } from 'framer-motion'
import { Star, DollarSign, Code, Briefcase, TrendingUp, Github } from 'lucide-react'
import './App.css'

const platforms = [
  {
    name: 'Crew AI',
    githubStars: '45,545',
    pricing: {
      free: 'Free (50 executions/month)',
      pro: 'Pro $25/mo (100 executions)',
      enterprise: 'Enterprise (custom pricing, SOC2, SSO)'
    },
    keyFeatures: [
      'Standalone framework (no LangChain dependency)',
      'Crews (autonomous agents) + Flows (event-driven control)',
      '5.76x faster than LangGraph',
      '100,000+ certified developers',
      'Production-ready with enterprise options'
    ],
    funding: '$18M Series A (October 2024)',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accentColor: '#667eea'
  },
  {
    name: 'AutoGen',
    githubStars: '55,345',
    pricing: {
      free: 'Free / Open Source',
      pro: 'N/A',
      enterprise: 'Microsoft backing'
    },
    keyFeatures: [
      'Multi-agent framework from Microsoft Research',
      'MCP server integration',
      'AutoGen Studio (no-code GUI)',
      'Human-in-the-loop capabilities',
      'Cross-language support (.NET + Python)'
    ],
    funding: 'Microsoft Research backed (no separate VC funding)',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accentColor: '#f093fb'
  },
  {
    name: 'LangGraph',
    githubStars: '25,922',
    pricing: {
      free: 'Free (5k traces/month)',
      pro: 'Plus $39/seat/mo (10k traces)',
      enterprise: 'Enterprise (custom, self-hosted)'
    },
    keyFeatures: [
      'Low-level orchestration framework',
      'Durable execution with checkpoints',
      'Human-in-the-loop workflows',
      'Comprehensive memory system',
      'LangSmith debugging tools for production'
    ],
    funding: 'LangChain Series A at $200M+ valuation (Sequoia, April 2023)',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accentColor: '#4facfe'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 12
    }
  }
}

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <motion.header 
        className="hero"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="hero-title"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          AI Agent Platforms Comparison 2026
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          A comprehensive comparison of Crew AI, AutoGen, and LangGraph — the leading frameworks for building autonomous AI agents
        </motion.p>
      </motion.header>

      {/* Platform Cards */}
      <motion.main 
        className="platforms-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {platforms.map((platform, index) => (
          <motion.div
            key={platform.name}
            className="platform-card"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              transition: { type: 'spring', stiffness: 300, damping: 20 }
            }}
          >
            {/* Gradient Header */}
            <div className="card-header" style={{ background: platform.gradient }}>
              <h2 className="platform-name">{platform.name}</h2>
            </div>

            {/* Card Body */}
            <div className="card-body">
              {/* GitHub Stars */}
              <div className="metric">
                <div className="metric-icon" style={{ background: platform.accentColor + '20' }}>
                  <Github style={{ color: platform.accentColor }} size={24} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">GitHub Stars</span>
                  <span className="metric-value">{platform.githubStars}</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="section">
                <div className="section-header">
                  <DollarSign size={20} style={{ color: platform.accentColor }} />
                  <h3>Pricing</h3>
                </div>
                <div className="pricing-tiers">
                  <div className="pricing-tier">
                    <span className="tier-label">Free</span>
                    <span className="tier-value">{platform.pricing.free}</span>
                  </div>
                  {platform.pricing.pro !== 'N/A' && (
                    <div className="pricing-tier">
                      <span className="tier-label">Pro</span>
                      <span className="tier-value">{platform.pricing.pro}</span>
                    </div>
                  )}
                  <div className="pricing-tier">
                    <span className="tier-label">Enterprise</span>
                    <span className="tier-value">{platform.pricing.enterprise}</span>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="section">
                <div className="section-header">
                  <Code size={20} style={{ color: platform.accentColor }} />
                  <h3>Key Features</h3>
                </div>
                <ul className="features-list">
                  {platform.keyFeatures.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Funding */}
              <div className="section">
                <div className="section-header">
                  <Briefcase size={20} style={{ color: platform.accentColor }} />
                  <h3>Funding</h3>
                </div>
                <p className="funding-text">{platform.funding}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.main>

      {/* Summary Section */}
      <motion.section 
        className="summary"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="summary-card">
          <h2 className="summary-title">
            <TrendingUp size={28} style={{ marginRight: '12px' }} />
            Executive Summary
          </h2>
          <div className="summary-grid">
            <div className="summary-section">
              <h3>Market Position</h3>
              <p>AutoGen leads in GitHub community traction with 55,345 stars, followed by Crew AI (45,545 stars) and LangGraph (25,922 stars).</p>
            </div>
            <div className="summary-section">
              <h3>Funding Landscape</h3>
              <ul>
                <li><strong>Crew AI:</strong> $18M Series A (Oct 2024) — freshest funding round</li>
                <li><strong>AutoGen:</strong> Microsoft Research backed (no separate VC)</li>
                <li><strong>LangGraph:</strong> Part of LangChain ($200M+ Series A, Sequoia)</li>
              </ul>
            </div>
            <div className="summary-section">
              <h3>Unique Differentiators</h3>
              <ul>
                <li><strong>Crew AI:</strong> Claims 5.76x performance vs LangGraph, standalone architecture</li>
                <li><strong>AutoGen:</strong> Microsoft backing, no-code GUI, cross-language support</li>
                <li><strong>LangGraph:</strong> LangChain ecosystem, LangSmith debugging platform</li>
              </ul>
            </div>
            <div className="summary-section">
              <h3>Recommendation</h3>
              <p>All 3 platforms are production-ready with enterprise options. Choose based on: <strong>AutoGen</strong> (strongest OSS community), <strong>Crew AI</strong> (performance + fresh funding), <strong>LangGraph</strong> (LangChain ecosystem integration).</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="footer">
        <p>Data sourced from GitHub, official documentation, and funding announcements (March 2026)</p>
        <p>Built with React + Vite + Framer Motion</p>
      </footer>
    </div>
  )
}

export default App
