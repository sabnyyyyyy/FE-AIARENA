import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, Trophy, Clock, Shield, ChevronRight, Users, Calendar } from 'lucide-react';
import { currentUser, recentBattles, players } from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const u = currentUser;
  const xpPct = (u.xp / u.xpToNext) * 100;

  return (
    <div className="lobby-wrapper">
      {/* Editorial Player Header (No Card Box, direct on BG) */}
      <section className="lobby-header-editorial animate-fadeIn">
        <div className="lobby-header-flex">
          <div className="avatar avatar-xl lobby-avatar">{u.avatar}</div>
          <div className="lobby-user-info">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-wide">{u.displayName}</h1>
              <span className="badge">{u.countryFlag} NA Region</span>
            </div>
            <p className="text-xs text-muted mt-1 uppercase tracking-wider">Level {u.level} · Elo Progress</p>
            <div className="lobby-xp-progress mt-3">
              <div className="progress">
                <div className="progress-fill" style={{ width: `${xpPct}%` }} />
              </div>
              <div className="flex justify-between text-xs text-muted mt-2">
                <span>{u.xp} XP</span>
                <span className="font-semibold">Level {u.level}</span>
                <span>{u.xpToNext} XP</span>
              </div>
            </div>
          </div>

          <div className="lobby-rank-box">
            <div className="lobby-rank-shield">
              <Shield size={14} className="text-muted" />
              <span className="lobby-rank-val font-mono">{u.rating}</span>
            </div>
            <span className="text-xs text-muted font-mono uppercase tracking-wider mt-2">{u.rank}</span>
          </div>
        </div>
      </section>

      {/* Grid Layout */}
      <div className="lobby-grid animate-fadeInUp delay-100">
        {/* Main Content Area */}
        <div className="lobby-main">
          
          {/* Asymmetrical Game Modes Selector (No card wrappers) */}
          <div className="lobby-modes-row">
            <div className="lobby-mode-item" onClick={() => navigate('/quick-match')}>
              <div className="lobby-mode-header">
                <span className="font-mono text-xs text-accent-primary">Mode 01</span>
                <Swords size={14} className="text-muted" />
              </div>
              <h3 className="lobby-mode-title mt-2">Quick Match Queue</h3>
              <p className="text-xs text-muted mt-1">Jump directly into a 1v1 battle arena queue.</p>
              <button className="btn btn-primary btn-sm mt-4">
                Find Match <ChevronRight size={12} />
              </button>
            </div>

            <div className="lobby-modes-divider" />

            <div className="lobby-mode-item" onClick={() => navigate('/daily')}>
              <div className="lobby-mode-header">
                <span className="font-mono text-xs text-accent-primary">Mode 02</span>
                <Trophy size={14} className="text-muted" />
              </div>
              <h3 className="lobby-mode-title mt-2">Daily Challenge Event</h3>
              <p className="text-xs text-muted mt-1">Complete today's challenge event for extra points.</p>
              <button className="btn btn-outline btn-sm mt-4">
                Accept Challenge <ChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* Active Live Spectator (Borderless Row List) */}
          <div className="lobby-section">
            <h2 className="lobby-title-bar">Live Spectator Queue</h2>
            <div className="live-matches-list">
              {recentBattles.slice(0, 2).map((b) => (
                <div key={b.id} className="live-match-item">
                  <div className="live-match-meta">
                    <span className="live-status"><span className="live-dot" /> Live Match</span>
                    <span className="badge">{b.category}</span>
                  </div>
                  <div className="live-match-participants mt-3">
                    <span className="participant font-semibold">{b.challenger.displayName}</span>
                    <span className="vs text-muted text-xs">vs</span>
                    <span className="participant font-semibold">{b.opponent.displayName}</span>
                  </div>
                  <p className="live-match-topic text-xs text-muted mt-2">
                    "{b.challenge}"
                  </p>
                  <div className="live-match-footer mt-4">
                    <span className="text-xs text-muted"><Users size={11} style={{ display: 'inline', marginRight: '4px' }} /> 1,248 watching</span>
                    <button className="btn btn-ghost btn-sm text-accent-primary p-0" onClick={() => navigate('/battle')}>
                      Watch Live <ChevronRight size={10} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Match Logs (Borderless List separated by simple lines) */}
          <div className="lobby-section">
            <h2 className="lobby-title-bar">Recent History</h2>
            <div className="history-list">
              {recentBattles.map((b) => {
                const isWin = b.result === 'win';
                return (
                  <div key={b.id} className="history-row-item">
                    <div className="history-status" style={{ color: isWin ? 'var(--success)' : 'var(--error)' }}>
                      <span className="font-mono font-bold text-xs">{isWin ? 'WIN' : 'LOSS'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold">vs {b.opponent.displayName}</div>
                      <div className="text-xs text-muted truncate">"{b.challenge}"</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold">{b.category}</div>
                      <div className="text-xs text-muted mt-0.5">+{b.xpEarned} XP</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Area (Borderless Lists) */}
        <div className="lobby-sidebar-col">
          {/* Online Friends */}
          <div className="sidebar-group-lobby">
            <h3 className="sidebar-title">Friends List</h3>
            <div className="friends-list-lobby">
              {players.map((p, i) => {
                const status = i === 0 ? 'online' : i === 1 ? 'away' : 'offline';
                const statusColor = status === 'online' ? 'var(--success)' : 'var(--text-muted)';
                return (
                  <div key={p.id} className="friend-row-lobby">
                    <div className="avatar avatar-sm">{p.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold truncate">{p.displayName}</div>
                      <div className="text-xxs text-muted flex items-center gap-1.5">
                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: statusColor }} />
                        {status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming events calendar */}
          <div className="sidebar-group-lobby">
            <h3 className="sidebar-title">Upcoming Tournaments</h3>
            <div className="t-events-list">
              <div className="t-event-item">
                <span className="t-event-date font-mono">12 JUL</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold truncate">Anime Prompt Cup</div>
                  <div className="text-xxs text-muted">Diamond & above</div>
                </div>
              </div>
              <div className="t-event-item">
                <span className="t-event-date font-mono">18 JUL</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold truncate">Web Dev Masters</div>
                  <div className="text-xxs text-muted">10k AC Pool</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .lobby-wrapper {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .lobby-header-editorial {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border-base);
        }

        .lobby-header-flex {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .lobby-avatar {
          border-radius: var(--radius-sm);
        }

        .lobby-user-info {
          flex: 1;
          min-width: 260px;
        }

        .lobby-xp-progress {
          max-width: 400px;
        }

        .lobby-rank-box {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .lobby-rank-shield {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
        }

        .lobby-rank-val {
          font-size: 13px;
          font-weight: 700;
        }

        .lobby-grid {
          display: grid;
          grid-template-columns: 1fr 240px;
          gap: 48px;
        }

        .lobby-main {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        /* Asymmetric Mode Selector - No cards */
        .lobby-modes-row {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 32px;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 40px;
        }

        .lobby-mode-item {
          display: flex;
          flex-direction: column;
          cursor: pointer;
        }

        .lobby-mode-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .lobby-mode-title {
          font-size: 15px;
          font-weight: 700;
        }

        .lobby-modes-divider {
          width: 1px;
          background: var(--border-base);
          align-self: stretch;
        }

        .lobby-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .lobby-title-bar {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .live-matches-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .live-match-item {
          padding: 20px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-md);
        }

        .live-status {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: var(--error);
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .live-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--error);
        }

        .live-match-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .live-match-participants {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }

        .live-match-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-dim);
          padding-top: 12px;
        }

        .history-list {
          display: flex;
          flex-direction: column;
        }

        .history-row-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-dim);
        }

        .history-row-item:last-child {
          border-bottom: none;
        }

        .history-status {
          width: 36px;
          flex-shrink: 0;
        }

        /* Sidebar col - no cards */
        .lobby-sidebar-col {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .sidebar-group-lobby {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sidebar-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .friends-list-lobby {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .friend-row-lobby {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .t-events-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .t-event-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .t-event-date {
          font-size: 9px;
          font-weight: 700;
          color: var(--primary);
          background: var(--primary-dim);
          padding: 4px;
          border-radius: var(--radius-sm);
          text-align: center;
          width: 36px;
        }

        .text-xxs {
          font-size: 10px;
        }

        @media (max-width: 900px) {
          .lobby-grid {
            grid-template-columns: 1fr;
          }
          .live-matches-list {
            grid-template-columns: 1fr;
          }
          .lobby-modes-row {
            grid-template-columns: 1fr;
          }
          .lobby-modes-divider {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
