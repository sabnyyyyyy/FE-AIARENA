import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, Play, Trophy, Users, Shield, ArrowRight, Activity, Zap, Cpu } from 'lucide-react';
import { liveStats } from '../data/mockData';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      {/* Sub-Header Stat Line */}
      <div className="stat-ticker font-mono">
        <span>Online: <strong style={{ color: 'var(--primary)' }}>{liveStats.playersOnline.toLocaleString()}</strong></span>
        <span className="stat-ticker-dot" />
        <span>Active Matches: <strong>{liveStats.activeBattles.toLocaleString()}</strong></span>
      </div>

      {/* Main Navigation */}
      <header className="landing-header">
        <div className="header-logo" onClick={() => navigate('/dashboard')}>
          <div className="logo-box">
            <Zap size={12} fill="currentColor" />
          </div>
          <span className="logo-text font-display">AI Arena</span>
        </div>
        <nav className="header-nav">
          <a href="#" className="nav-link">Explore</a>
          <a href="#" onClick={() => navigate('/quick-match')} className="nav-link">Battles</a>
          <a href="#" onClick={() => navigate('/dashboard')} className="nav-link">Tournament</a>
          <a href="#" onClick={() => navigate('/leaderboard')} className="nav-link">Leaderboard</a>
          <a href="#" className="nav-link">Community</a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/auth')}>Sign In</button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/auth')}>Play Now</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          
          {/* Left Column: Typography & Actions */}
          <div className="hero-content">
            <span className="hero-tag font-mono">AI Competition Platform</span>
            <h1 className="hero-title">
              Where creativity <br />
              becomes <span className="accent-text">competition</span>.
            </h1>
            <p className="hero-subtitle">
              Compete against creators worldwide by solving AI-powered creative challenges and climb the global leaderboard.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/auth')}>
                Play Now <ArrowRight size={14} style={{ marginLeft: '4px' }} />
              </button>
              <button className="btn btn-outline btn-lg" onClick={() => navigate('/battle')}>
                Watch Live Battles
              </button>
            </div>
          </div>

          {/* Center/Right: Cinematic AI Battle Visualization & Floating Panels */}
          <div className="hero-visual">
            <div className="visual-graphic-container">
              {/* Abstract Neural Arena SVG Visualization */}
              <svg className="arena-svg" viewBox="0 0 600 600" fill="none">
                <defs>
                  <radialGradient id="vortex-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Background Glow */}
                <circle cx="300" cy="300" r="280" fill="url(#vortex-glow)" />

                {/* Core Arena rings */}
                <circle cx="300" cy="300" r="200" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <circle cx="300" cy="300" r="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 8" />
                <circle cx="300" cy="300" r="80" stroke="rgba(124,128,240,0.15)" strokeWidth="1.5" />

                {/* Axis lines */}
                <line x1="300" y1="50" x2="300" y2="550" stroke="rgba(255,255,255,0.02)" />
                <line x1="50" y1="300" x2="550" y2="300" stroke="rgba(255,255,255,0.02)" />

                {/* Neural Networks (Competitors) */}
                {/* Challenger Nodes (Left) */}
                <g className="challenger-nodes">
                  <path d="M 120 220 L 160 260 L 220 220 L 220 380 L 160 340 L 120 380 Z" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="rgba(255,255,255,0.01)" />
                  <circle cx="120" cy="220" r="4" fill="var(--text-secondary)" />
                  <circle cx="160" cy="260" r="4" fill="var(--text-secondary)" />
                  <circle cx="220" cy="220" r="6" fill="#7C3AED" />
                  <circle cx="220" cy="380" r="4" fill="var(--text-secondary)" />
                  <circle cx="160" cy="340" r="5" fill="#7C3AED" />
                  <circle cx="120" cy="380" r="4" fill="var(--text-secondary)" />
                </g>

                {/* Opponent Nodes (Right) */}
                <g className="opponent-nodes">
                  <path d="M 480 220 L 440 260 L 380 220 L 380 380 L 440 340 L 480 380 Z" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="rgba(255,255,255,0.01)" />
                  <circle cx="480" cy="220" r="4" fill="var(--text-secondary)" />
                  <circle cx="440" cy="260" r="4" fill="var(--text-secondary)" />
                  <circle cx="380" cy="220" r="6" fill="#7C3AED" />
                  <circle cx="380" cy="380" r="4" fill="var(--text-secondary)" />
                  <circle cx="440" cy="340" r="5" fill="#7C3AED" />
                  <circle cx="480" cy="380" r="4" fill="var(--text-secondary)" />
                </g>

                {/* Active Battle Pulses */}
                <path d="M 220 220 Q 300 240 380 220" stroke="#7C3AED" strokeWidth="2" strokeDasharray="5 15" strokeLinecap="round" />
                <path d="M 160 340 Q 300 360 440 340" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="10 20" strokeLinecap="round" />
                
                {/* Central Vortex */}
                <circle cx="300" cy="300" r="16" fill="#09090B" stroke="#7C3AED" strokeWidth="3" />
                <circle cx="300" cy="300" r="4" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Overlapping Floating Panel 1 (Stats Card) */}
            <div className="floating-stat-card card-bordered">
              <div className="stat-num font-mono">1.2M+</div>
              <div className="stat-desc">Matches Completed</div>
            </div>

            {/* Overlapping Floating Panel 2 (Active Challenge Card) */}
            <div className="floating-challenge-card card-bordered">
              <span className="badge mb-2">Live Category</span>
              <div className="challenge-title">Creative Storytelling</div>
              <p className="challenge-desc text-muted">Solve prompts in under 3 minutes.</p>
              <button className="btn btn-outline btn-sm w-full mt-3" onClick={() => navigate('/auth')}>
                Join Lobby
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Partners/Logos Section */}
      <section className="partners-section">
        <div className="partners-container">
          <span className="partners-label font-mono">Supported Integrations</span>
          <div className="partners-logos">
            <span className="logo-item">OpenAI GPT-4o</span>
            <span className="logo-item">Anthropic Claude</span>
            <span className="logo-item">Meta Llama 3</span>
            <span className="logo-item">Stability AI</span>
            <span className="logo-item">Google Gemini</span>
          </div>
        </div>
      </section>

      {/* Editorial Split Section */}
      <section className="split-info-section">
        <div className="split-info-container">
          <div className="split-info-left">
            <div className="split-icon-box">
              <Cpu size={16} />
            </div>
            <p className="split-tag font-mono">Decentralized Evaluation</p>
          </div>
          <div className="split-info-right">
            <h3 className="split-description-heading">
              Our platform uses automated AI judges to score challenge submissions objectively based on creativity, formatting constraints, and narrative alignment.
            </h3>
          </div>
        </div>
      </section>

      {/* Dynamic Digital Stats Section */}
      <section className="digital-stats-section">
        <div className="digital-stats-container">
          <div className="digi-stat">
            <h2 className="digi-stat-number font-mono">50+</h2>
            <div className="digi-stat-line" />
            <span className="digi-stat-label">Creative Categories</span>
          </div>
          <div className="digi-stat">
            <h2 className="digi-stat-number font-mono">98%</h2>
            <div className="digi-stat-line" />
            <span className="digi-stat-label">Evaluation Consensus</span>
          </div>
          <div className="digi-stat">
            <h2 className="digi-stat-number font-mono">10K AC</h2>
            <div className="digi-stat-line" />
            <span className="digi-stat-label">Weekend Tournament Pool</span>
          </div>
        </div>
      </section>

      <style>{`
        .landing-wrapper {
          min-height: 100vh;
          background: #09090B;
          color: var(--text-primary);
          display: flex;
          flex-direction: column;
        }

        /* Stat Ticker */
        .stat-ticker {
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 11px;
          color: var(--text-muted);
          border-bottom: 1px solid var(--border-subtle);
        }

        .stat-ticker-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--text-muted);
        }

        /* Nav Header */
        .landing-header {
          height: 64px;
          border-bottom: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
        }

        .header-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .logo-box {
          width: 24px;
          height: 24px;
          background: var(--text-primary);
          color: var(--bg-base);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text {
          font-size: 13px;
          font-weight: 700;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-link {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Hero Layout - Inspired by Attached Reference */
        .hero-section {
          padding: 80px 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-container {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .hero-tag {
          font-size: 11px;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.15em;
        }

        .hero-title {
          font-size: 48px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.03em;
        }

        .accent-text {
          color: var(--primary);
        }

        .hero-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 440px;
        }

        .hero-ctas {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 16px;
        }

        /* Right Hero Graphic & Panels */
        .hero-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-graphic-container {
          width: 100%;
          max-width: 460px;
        }

        .arena-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Floating Overlapping Panels */
        .floating-stat-card {
          position: absolute;
          top: 10%;
          right: -10px;
          width: 140px;
          padding: 16px;
          z-index: 10;
        }

        .stat-num {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-desc {
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .floating-challenge-card {
          position: absolute;
          bottom: 10%;
          left: -20px;
          width: 180px;
          padding: 16px;
          z-index: 10;
        }

        .challenge-title {
          font-size: 12px;
          font-weight: 700;
        }

        .challenge-desc {
          font-size: 10px;
          margin-top: 2px;
        }

        /* Partners logos section */
        .partners-section {
          border-top: 1px solid var(--border-base);
          border-bottom: 1px solid var(--border-base);
          padding: 32px 32px;
          display: flex;
          justify-content: center;
        }

        .partners-container {
          max-width: 1200px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
        }

        .partners-label {
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .partners-logos {
          display: flex;
          align-items: center;
          gap: 32px;
          flex-wrap: wrap;
        }

        .logo-item {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Editorial Split */
        .split-info-section {
          padding: 80px 32px;
          display: flex;
          justify-content: center;
        }

        .split-info-container {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 64px;
          align-items: start;
        }

        .split-info-left {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .split-icon-box {
          width: 32px;
          height: 32px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
        }

        .split-tag {
          font-size: 11px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .split-info-right {
          border-left: 1px solid var(--border-base);
          padding-left: 48px;
        }

        .split-description-heading {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Digital Stats Row */
        .digital-stats-section {
          padding: 80px 32px;
          border-top: 1px solid var(--border-base);
          display: flex;
          justify-content: center;
        }

        .digital-stats-container {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
        }

        .digi-stat {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .digi-stat-number {
          font-size: 32px;
          font-weight: 700;
        }

        .digi-stat-line {
          height: 1px;
          background: var(--border-base);
          width: 100%;
        }

        .digi-stat-label {
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .split-info-container {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .split-info-right {
            border-left: none;
            padding-left: 0;
          }

          .digital-stats-container {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .floating-stat-card, .floating-challenge-card {
            position: static;
            width: 100%;
            margin-top: 16px;
          }
        }
      `}</style>
    </div>
  );
}
