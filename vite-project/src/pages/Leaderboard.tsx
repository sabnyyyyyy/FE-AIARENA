import React, { useState } from 'react';
import { Search, Trophy, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { leaderboard, battleCategories } from '../data/mockData';

function RankChange({ change }: { change: number }) {
  if (change > 0) return <span className="lb-change up"><ArrowUp size={11} />+{change}</span>;
  if (change < 0) return <span className="lb-change down"><ArrowDown size={11} />{change}</span>;
  return <span className="lb-change same"><Minus size={11} /></span>;
}

export default function Leaderboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('Season 04');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = leaderboard.filter(e =>
    e.user.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const top3 = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  return (
    <div className="lb-wrapper animate-fadeIn">
      {/* Header */}
      <div className="lb-header mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">Leaderboard</h1>
          <p className="text-sm text-muted mt-1">Top-ranked prompt creators & AI engineers.</p>
        </div>
        
        {/* Season Selector */}
        <div className="lb-filters">
          {['Season 04', 'Season 03', 'All Time'].map(s => (
            <button
              key={s}
              className={`btn btn-sm ${selectedSeason === s ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setSelectedSeason(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="lb-sub-filters mb-8">
        <div className="lb-category-tabs">
          <button
            className={`category-tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Categories
          </button>
          {battleCategories.slice(0, 4).map(c => (
            <button
              key={c.id}
              className={`category-tab-btn ${activeCategory === c.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="lb-search-box">
          <Search size={13} className="lb-search-icon" />
          <input
            type="text"
            className="input lb-search-input"
            placeholder="Search creators..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Podium Layout (No pedestals or heavy boxes, clean columns with whitespace) */}
      <div className="lb-podium mb-12">
        {[1, 0, 2].map(idx => {
          const entry = top3[idx];
          if (!entry) return null;
          const medals = ['👑', '🥈', '🥉'];
          const medalColors = ['#F59E0B', '#94A3B8', '#C97C3A'];
          return (
            <div key={entry.rank} className="podium-col">
              <span className="podium-medal">{medals[idx]}</span>
              <div className="avatar avatar-xl podium-avatar mt-3">
                {entry.user.avatar}
              </div>
              <h3 className="podium-name mt-3">{entry.user.displayName}</h3>
              <span className="podium-rank-tag text-xs text-muted">{entry.user.rank}</span>
              <span className="podium-rating font-mono text-lg mt-1" style={{ color: medalColors[idx] }}>
                {entry.rating}
              </span>
              <div className="podium-stats font-mono text-xxs mt-3 text-muted">
                <span>{entry.wins} Wins</span>
                <span>·</span>
                <span>{entry.winRate}% WR</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Borderless Standings List */}
      <div className="lb-standings-section">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Rank</th>
              <th>Player</th>
              <th>Rating</th>
              <th>Wins</th>
              <th>Win Rate</th>
              <th style={{ width: '80px', textAlign: 'right' }}>Trend</th>
            </tr>
          </thead>
          <tbody>
            {rest.map(entry => {
              const isMe = entry.user.id === 'u1';
              return (
                <tr key={entry.rank} className={isMe ? 'row-highlight' : ''}>
                  <td><span className="font-mono text-xs font-bold">#{entry.rank}</span></td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar avatar-sm">{entry.user.avatar}</div>
                      <div>
                        <div className="text-sm font-semibold">{entry.user.displayName}</div>
                        <div className="text-xs text-muted">{entry.user.countryFlag} {entry.user.rank}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs font-bold">{entry.rating}</span></td>
                  <td><span className="font-mono text-xs">{entry.wins}</span></td>
                  <td><span className="font-mono text-xs">{entry.winRate}%</span></td>
                  <td style={{ textAlign: 'right' }}><RankChange change={entry.change} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <style>{`
        .lb-wrapper {
          display: flex;
          flex-direction: column;
        }

        .lb-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .lb-filters {
          display: flex;
          gap: 4px;
        }

        .lb-sub-filters {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 12px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .lb-category-tabs {
          display: flex;
          gap: 16px;
        }

        .category-tab-btn {
          background: transparent;
          border: none;
          font-family: var(--font-sans);
          font-size: 12px;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
          position: relative;
        }

        .category-tab-btn:hover {
          color: var(--text-primary);
        }

        .category-tab-btn.active {
          color: var(--text-primary);
          font-weight: 600;
        }

        .category-tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -13px;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--text-primary);
        }

        .lb-search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .lb-search-icon {
          position: absolute;
          left: 10px;
          color: var(--text-muted);
        }

        .lb-search-input {
          padding-left: 28px !important;
          width: 180px;
        }

        /* Podium Column Layout with Ample Whitespace */
        .lb-podium {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 64px;
          padding: 24px 0;
          border-bottom: 1px solid var(--border-base);
        }

        .podium-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          min-width: 140px;
        }

        .podium-medal {
          font-size: 24px;
        }

        .podium-avatar {
          border-radius: var(--radius-sm);
        }

        .podium-name {
          font-size: 14px;
          font-weight: 700;
        }

        .podium-stats {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .text-xxs {
          font-size: 10px;
        }

        .lb-change {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          font-size: 11px;
          font-weight: 700;
        }

        .lb-change.up { color: var(--success); }
        .lb-change.down { color: var(--error); }
        .lb-change.same { color: var(--text-muted); }

        .row-highlight {
          background: var(--border-subtle);
        }

        @media (max-width: 768px) {
          .lb-podium {
            flex-direction: column;
            align-items: center;
            gap: 32px;
          }
          .lb-sub-filters {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
