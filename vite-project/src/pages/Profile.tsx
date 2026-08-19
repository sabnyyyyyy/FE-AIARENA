import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Swords, TrendingUp, Award, Target, Edit3, Shield } from 'lucide-react';
import { currentUser, recentBattles, rankTiers } from '../data/mockData';

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'battles' | 'badges'>('overview');
  const u = currentUser;
  const winRate = Math.round((u.wins / (u.wins + u.losses)) * 100);
  const xpPct = (u.xp / u.xpToNext) * 100;

  return (
    <div className="profile-wrapper animate-fadeIn">
      {/* Editorial Profile Header - Flat layout, no box wrap */}
      <section className="profile-header-section mb-12">
        <div className="profile-header-flex">
          <div className="avatar avatar-2xl profile-avatar">{u.avatar}</div>
          <div className="profile-header-info">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-wide">{u.displayName}</h1>
              <span className="badge">{u.countryFlag} {u.country}</span>
            </div>
            <p className="text-xs text-muted mt-1 font-mono">@{u.username} · Joined {new Date(u.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            <p className="profile-bio text-secondary mt-4">{u.bio}</p>
          </div>
          <button className="btn btn-outline btn-sm profile-edit-btn"><Edit3 size={12} /> Edit Profile</button>
        </div>
      </section>

      {/* Stats Counter Rows (No Card Boxes, simple typographic layouts) */}
      <section className="profile-stats-row mb-12">
        <div className="profile-stat-item">
          <span className="stat-num font-mono">{u.rating}</span>
          <span className="stat-label">Elo Rating</span>
        </div>
        <div className="profile-stat-divider" />
        <div className="profile-stat-item">
          <span className="stat-num font-mono text-success">{u.wins}</span>
          <span className="stat-label">Wins</span>
        </div>
        <div className="profile-stat-divider" />
        <div className="profile-stat-item">
          <span className="stat-num font-mono text-error">{u.losses}</span>
          <span className="stat-label">Losses</span>
        </div>
        <div className="profile-stat-divider" />
        <div className="profile-stat-item">
          <span className="stat-num font-mono">{winRate}%</span>
          <span className="stat-label">Win Rate</span>
        </div>
        <div className="profile-stat-divider" />
        <div className="profile-stat-item">
          <span className="stat-num font-mono" style={{ color: 'var(--warning)' }}>🔥 {u.streak}</span>
          <span className="stat-label">Streak</span>
        </div>
      </section>

      {/* Rank Shield & Tab navigation */}
      <div className="profile-body-layout">
        
        {/* Left Column: Current Rank & XP Progression */}
        <div className="profile-rank-col">
          <div className="profile-rank-info">
            <span className="text-xs text-muted font-mono uppercase tracking-wider">Rank Status</span>
            <div className="flex items-center gap-4 mt-3">
              <span className="text-3xl">💎</span>
              <div>
                <h3 className="text-base font-bold">{u.rank}</h3>
                <span className="text-xs text-muted font-mono">Rating {u.rating}</span>
              </div>
            </div>
            
            <div className="profile-xp-meter mt-6">
              <div className="flex justify-between text-xs text-muted mb-2 font-mono">
                <span>Level {u.level}</span>
                <span>{u.xp} / {u.xpToNext} XP</span>
              </div>
              <div className="progress">
                <div className="progress-fill" style={{ width: `${xpPct}%` }} />
              </div>
            </div>

            <div className="profile-rank-list mt-8">
              {rankTiers.map(r => (
                <div key={r.name} className={`rank-row-item ${u.rating >= r.minRating ? 'achieved' : ''}`}>
                  <span className="text-sm">{r.icon}</span>
                  <span className="text-xs font-semibold flex-1">{r.name}</span>
                  <span className="font-mono text-xxs text-muted">{r.minRating}+</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed Performance Content */}
        <div className="profile-content-col">
          <div className="profile-tabs mb-6">
            {(['overview', 'battles', 'badges'] as const).map(tab => (
              <button key={tab} className={`profile-tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="profile-tab-panel animate-fadeIn">
              <h3 className="section-title mb-4">Performance by Category</h3>
              <div className="category-performance-list">
                {[
                  { name: 'Creative Writing', winRate: 82, battles: 48, icon: '✍️' },
                  { name: 'Poetry', winRate: 78, battles: 32, icon: '🎭' },
                  { name: 'Code', winRate: 61, battles: 28, icon: '💻' },
                  { name: 'Marketing', winRate: 88, battles: 15, icon: '📣' },
                  { name: 'Philosophy', winRate: 75, battles: 11, icon: '🧠' },
                ].map(cat => (
                  <div key={cat.name} className="cat-perf-row">
                    <span className="text-lg">{cat.icon}</span>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1.5 text-xs">
                        <span className="font-semibold">{cat.name}</span>
                        <span className="text-muted">{cat.battles} battles</span>
                      </div>
                      <div className="progress">
                        <div className="progress-fill" style={{ width: `${cat.winRate}%` }} />
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold" style={{ minWidth: '40px', textAlign: 'right' }}>
                      {cat.winRate}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'battles' && (
            <div className="profile-tab-panel animate-fadeIn">
              <table className="table">
                <thead>
                  <tr>
                    <th>Opponent</th>
                    <th>Category</th>
                    <th>Score</th>
                    <th>Result</th>
                    <th style={{ textAlign: 'right' }}>Elo</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBattles.map(b => (
                    <tr key={b.id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar avatar-sm">{b.opponent.avatar}</div>
                          <span className="text-xs font-semibold">{b.opponent.displayName}</span>
                        </div>
                      </td>
                      <td><span className="badge">{b.category}</span></td>
                      <td><span className="font-mono text-xs">{b.score.challenger} - {b.score.opponent}</span></td>
                      <td>
                        <span className={`text-xxs font-bold font-mono ${b.result === 'win' ? 'text-success' : 'text-error'}`}>
                          {b.result.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className={`font-mono text-xs ${b.ratingChange >= 0 ? 'text-success' : 'text-error'}`}>
                          {b.ratingChange >= 0 ? '+' : ''}{b.ratingChange}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="profile-tab-panel animate-fadeIn">
              <div className="profile-badges-list">
                {u.badges.map(b => (
                  <div key={b.id} className="profile-badge-row">
                    <span className="badge-icon">{b.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-bold">{b.name}</div>
                      <div className="text-xs text-muted">{b.description}</div>
                    </div>
                    <span className="badge text-xxs">{b.rarity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      <style>{`
        .profile-wrapper {
          display: flex;
          flex-direction: column;
        }

        .profile-header-section {
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-base);
        }

        .profile-header-flex {
          display: flex;
          align-items: center;
          gap: 32px;
          flex-wrap: wrap;
        }

        .profile-avatar {
          border-radius: var(--radius-sm);
        }

        .profile-header-info {
          flex: 1;
          min-width: 280px;
        }

        .profile-bio {
          font-size: 14px;
          line-height: 1.6;
          max-width: 520px;
        }

        .profile-edit-btn {
          margin-left: auto;
        }

        /* Borderless stats counter row */
        .profile-stats-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 24px;
        }

        .profile-stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
        }

        .stat-num {
          font-size: 32px;
          font-weight: 700;
        }

        .stat-label {
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 4px;
          font-weight: 600;
        }

        .profile-stat-divider {
          width: 1px;
          height: 32px;
          background: var(--border-base);
        }

        .profile-body-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 48px;
        }

        .profile-rank-col {
          border-right: 1px solid var(--border-base);
          padding-right: 32px;
        }

        .profile-rank-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .rank-row-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px;
          opacity: 0.35;
          border-radius: var(--radius-sm);
        }

        .rank-row-item.achieved {
          opacity: 1;
          background: var(--bg-surface);
        }

        .profile-tabs {
          display: flex;
          gap: 20px;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .profile-tab-btn {
          background: transparent;
          border: none;
          font-family: var(--font-sans);
          font-size: 13px;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px 0;
          font-weight: 500;
          position: relative;
        }

        .profile-tab-btn:hover {
          color: var(--text-primary);
        }

        .profile-tab-btn.active {
          color: var(--text-primary);
          font-weight: 600;
        }

        .profile-tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -9px;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--text-primary);
        }

        .category-performance-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cat-perf-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .profile-badges-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .profile-badge-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-bottom: 1px solid var(--border-dim);
        }

        .badge-icon {
          font-size: 24px;
        }

        .text-xxs {
          font-size: 10px;
        }

        @media (max-width: 900px) {
          .profile-body-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .profile-rank-col {
            border-right: none;
            padding-right: 0;
            border-bottom: 1px solid var(--border-base);
            padding-bottom: 32px;
          }
          .profile-stats-row {
            flex-wrap: wrap;
            gap: 16px;
          }
          .profile-stat-divider {
            display: none;
          }
          .profile-stat-item {
            flex: 0 0 45%;
          }
          .profile-edit-btn {
            margin-left: 0;
            margin-top: 16px;
          }
        }
      `}</style>
    </div>
  );
}
