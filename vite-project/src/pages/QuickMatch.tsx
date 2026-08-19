import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, ChevronRight, Zap, Users, Clock, Target, Play } from 'lucide-react';

const categories = [
  {
    id: 'creative',
    name: 'Creative Writing',
    desc: 'Narrative prose, short stories, and structural fiction challenges.',
    difficulty: 'Medium',
    players: 1248,
    wait: '12s',
    reward: '1,200 XP',
    mood: 'Construct a story with precise theme and character parameters.',
    accent: '#6366F1',
    // Quill & manuscript page SVG
    svg: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path d="M16 48 L48 48 L48 16 L32 16 L24 24 L16 24 Z" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <line x1="20" y1="28" x2="44" y2="28" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <line x1="20" y1="34" x2="44" y2="34" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <line x1="20" y1="40" x2="36" y2="40" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <path d="M42 22 L24 40 L20 44 L24 44 L44 24 Z" fill="#6366F1" opacity="0.8" />
        <circle cx="42" cy="22" r="2" fill="#FFFFFF" />
      </svg>
    )
  },
  {
    id: 'poetry',
    name: 'Poetry & Sonnets',
    desc: 'Structured rhyming schemes, haikus, and metered verse creation.',
    difficulty: 'Hard',
    players: 840,
    wait: '24s',
    reward: '1,500 XP',
    mood: 'Manipulate rhyme, meter, and syllable constraints dynamically.',
    accent: '#EC4899',
    // Tragedy & Comedy mask outline SVGs
    svg: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        {/* Left Mask */}
        <path d="M14 20 C14 20, 18 16, 26 16 C34 16, 38 20, 38 28 C38 36, 32 44, 26 44 C20 44, 14 36, 14 28 Z" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <circle cx="21" cy="26" r="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="31" cy="26" r="2" fill="rgba(255,255,255,0.3)" />
        <path d="M22 36 Q 26 32 30 36" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />

        {/* Right Mask */}
        <path d="M26 24 C26 24, 30 20, 38 20 C46 20, 50 24, 50 32 C50 40, 44 48, 38 48 C32 48, 26 40, 26 32 Z" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <circle cx="33" cy="30" r="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="43" cy="30" r="2" fill="rgba(255,255,255,0.3)" />
        <path d="M34 38 Q 38 42 42 38" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'code',
    name: 'Algorithm Alchemist',
    desc: 'Explain logic structures and generate code syntax in real time.',
    difficulty: 'Hard',
    players: 942,
    wait: '18s',
    reward: '1,300 XP',
    mood: 'Describe code flow and solve algorithms under tight timelines.',
    accent: '#10B981',
    // Coding terminal & binary node paths
    svg: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="14" y="16" width="36" height="32" rx="4" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <path d="M18 24 L22 28 L18 32" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="26" y1="32" x2="36" y2="32" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="46" cy="20" r="2" fill="var(--text-muted)" />
        <circle cx="46" cy="36" r="3" fill="#6366F1" />
        <path d="M38 48 L46 44" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      </svg>
    )
  },
  {
    id: 'marketing',
    name: 'Marketing Copy',
    desc: 'High-converting ad copies, slogans, and product slogans.',
    difficulty: 'Easy',
    players: 612,
    wait: '8s',
    reward: '800 XP',
    mood: 'Optimize sentence lengths and word choices for impact scores.',
    accent: '#F59E0B',
    // Loudspeaker with sound wave lines SVG
    svg: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path d="M16 28 L24 28 L36 18 L36 46 L24 36 L16 36 Z" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <path d="M42 24 Q 48 32 42 40" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M46 18 Q 54 32 46 46" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="32" r="2" fill="#FFFFFF" />
      </svg>
    )
  }
];

export default function QuickMatch() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('ranked');
  const [timeLimit, setTimeLimit] = useState(5);

  const canProceed = selectedCategory !== null;

  return (
    <div className="qm-wrapper animate-fadeIn">
      {/* Editorial Title */}
      <div className="qm-header mb-8">
        <span className="qm-tag font-mono">Lobby Matchmaking</span>
        <h1 className="text-3xl font-bold tracking-wide mt-2">Enter Arena</h1>
        <p className="text-sm text-muted mt-1">Select your battle category and challenge creators globally.</p>
      </div>

      <div className="qm-grid-layout">
        
        {/* Left main: Cinematic Category Showcase */}
        <div className="qm-categories-col">
          <h3 className="section-title mb-6">Choose Arena Category</h3>
          <div className="qm-categories-list">
            {categories.map(cat => {
              const isActive = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`qm-category-showcase ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(isActive ? null : cat.id)}
                  style={{ '--cat-accent': cat.accent } as React.CSSProperties}
                >
                  <div className="showcase-illustration">
                    {cat.svg}
                  </div>
                  
                  <div className="showcase-details">
                    <div className="flex items-center gap-3">
                      <h4 className="showcase-title">{cat.name}</h4>
                      <span className="badge font-mono text-xxs">{cat.difficulty}</span>
                    </div>
                    <p className="showcase-desc text-muted mt-1">{cat.desc}</p>
                    <p className="showcase-mood text-secondary text-xs mt-3">
                      <em>{cat.mood}</em>
                    </p>
                  </div>

                  {/* Right side live status metrics */}
                  <div className="showcase-status">
                    <div className="status-metric font-mono text-xs">
                      <Users size={12} className="text-muted" />
                      <span>{cat.players.toLocaleString()} online</span>
                    </div>
                    <div className="status-metric font-mono text-xs mt-2">
                      <Clock size={12} className="text-muted" />
                      <span>{cat.wait} queue</span>
                    </div>
                    <div className="status-metric font-mono text-xs mt-2">
                      <Zap size={12} className="text-accent-primary" />
                      <span>{cat.reward}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side: Floating Match Summary */}
        <div className="qm-summary-col">
          <div className="qm-summary-card card-bordered">
            <h3 className="summary-title font-mono text-xs uppercase tracking-wider">Battle Settings</h3>
            
            <div className="summary-rows mt-8">
              <div className="summary-row">
                <span className="text-xs text-muted">Category</span>
                <span className="text-xs font-bold text-primary">
                  {selectedCategory
                    ? categories.find(c => c.id === selectedCategory)?.name
                    : 'Not Selected'}
                </span>
              </div>
              <div className="summary-row">
                <span className="text-xs text-muted">Lobby Type</span>
                <span className="text-xs font-bold">Ranked 1v1 Arena</span>
              </div>
              <div className="summary-row">
                <span className="text-xs text-muted">Queue Type</span>
                <span className="text-xs font-bold uppercase font-mono">Elo Matchmaking</span>
              </div>
            </div>

            {/* Time limit range slide widget */}
            <div className="summary-slider mt-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-muted font-mono">Timer Constraint</span>
                <span className="text-xs font-bold font-mono">{timeLimit} Minutes</span>
              </div>
              <input
                type="range"
                min={3}
                max={10}
                value={timeLimit}
                onChange={e => setTimeLimit(Number(e.target.value))}
                className="qm-range-slider"
              />
              <div className="flex justify-between text-xxs text-muted mt-2 font-mono">
                <span>3m</span>
                <span>10m</span>
              </div>
            </div>

            {/* Match CTA buttons */}
            <div className="summary-actions mt-8">
              <button
                className="btn btn-accent btn-lg w-full justify-center"
                disabled={!canProceed}
                onClick={() => navigate('/matchmaking')}
              >
                <Swords size={13} fill="currentColor" />
                <span>Search Opponent</span>
              </button>
              {!canProceed && (
                <span className="text-xxs text-error mt-2 text-center block font-mono">
                  Select a category above to play
                </span>
              )}
            </div>

            {/* Gamer Guidelines */}
            <div className="summary-guidelines mt-8 border-top pt-6">
              <h4 className="text-xxs font-bold text-muted uppercase tracking-wider">Arena Guidelines</h4>
              <p className="text-xxs text-muted mt-2 leading-relaxed">
                Creators receive prompt inputs simultaneously. The AI evaluation compares accuracy, formatting patterns, and style metrics.
              </p>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .qm-wrapper {
          display: flex;
          flex-direction: column;
        }

        .qm-tag {
          font-size: 11px;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .qm-grid-layout {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 48px;
        }

        .qm-categories-col {
          display: flex;
          flex-direction: column;
        }

        .section-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .qm-categories-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* Cinematic Category Cards */
        .qm-category-showcase {
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 24px;
          border: 1px solid var(--border-base);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-base);
          background: var(--bg-base);
        }

        .qm-category-showcase:hover {
          border-color: var(--border-strong);
        }

        .qm-category-showcase.active {
          border-color: var(--cat-accent);
          background: rgba(255,255,255,0.01);
        }

        .showcase-illustration {
          flex-shrink: 0;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .showcase-details {
          flex: 1;
        }

        .showcase-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .showcase-desc {
          font-size: 12px;
          line-height: 1.4;
        }

        .showcase-status {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          min-width: 110px;
          border-left: 1px solid var(--border-base);
          padding-left: 20px;
        }

        .status-metric {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
        }

        /* Floating summary column */
        .qm-summary-col {
          align-self: start;
        }

        .qm-summary-card {
          padding: 24px;
        }

        .summary-title {
          color: var(--text-muted);
        }

        .summary-rows {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 8px;
        }

        .summary-slider {
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          padding: 16px;
        }

        .qm-range-slider {
          width: 100%;
          -webkit-appearance: none;
          appearance: none;
          height: 2px;
          background: var(--border-base);
          outline: none;
        }

        .qm-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--text-primary);
          cursor: pointer;
        }

        .border-top {
          border-top: 1px solid var(--border-base);
        }

        .pt-6 {
          padding-top: 24px;
        }

        .text-xxs {
          font-size: 10px;
        }

        @media (max-width: 900px) {
          .qm-grid-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .qm-summary-col {
            position: static;
            width: 100%;
          }
          .qm-category-showcase {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .showcase-status {
            border-left: none;
            padding-left: 0;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 12px;
            width: 100%;
            border-top: 1px solid var(--border-base);
            padding-top: 16px;
          }
        }
      `}</style>
    </div>
  );
}
