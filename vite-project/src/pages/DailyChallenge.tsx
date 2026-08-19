import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Clock, Zap, Users, ChevronRight, Flame, CheckCircle, Lock } from 'lucide-react';
import { dailyChallenges } from '../data/mockData';
import { useCountdown } from '../hooks/useTimer';

export default function DailyChallenge() {
  const navigate = useNavigate();
  const countdown = useCountdown('2026-07-06T00:00:00Z');

  return (
    <div className="dc-wrapper animate-fadeIn">
      {/* Editorial Header */}
      <div className="dc-header mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">Daily Challenges</h1>
          <p className="text-sm text-muted mt-1">Fresh creative events refresh every 24 hours. Climb standings.</p>
        </div>
        <div className="dc-timer">
          <Clock size={13} className="text-error" />
          <span className="font-mono text-sm text-error">
            {String(countdown.hours).padStart(2,'0')}:{String(countdown.minutes).padStart(2,'0')}:{String(countdown.seconds).padStart(2,'0')}
          </span>
          <span className="text-xs text-muted font-mono">left</span>
        </div>
      </div>

      {/* Flat Streak Panel (No boxes, clean borderless row) */}
      <div className="dc-streak-row mb-12">
        <div className="flex items-center gap-3">
          <Flame size={18} style={{ color: 'var(--warning)' }} />
          <div>
            <div className="text-sm font-bold">5 Day Streak</div>
            <p className="text-xs text-muted">Complete today's challenge to maintain Elo multiplier.</p>
          </div>
        </div>
        <div className="streak-dots font-mono">
          {['M','T','W','T','F','S','S'].map((day, i) => (
            <div key={i} className={`streak-dot ${i < 5 ? 'active' : ''}`}>
              <span>{day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid List for active daily challenges */}
      <div className="dc-list mb-12">
        {dailyChallenges.map((ch, idx) => {
          const isComplete = ch.attempts >= ch.maxAttempts;
          return (
            <div key={ch.id} className="dc-list-item">
              <div className="dc-item-main">
                <div className="flex items-center gap-3">
                  <span className="badge badge-primary font-mono text-xs">{ch.difficulty.toUpperCase()}</span>
                  <span className="badge">{ch.category}</span>
                </div>
                <h3 className="dc-item-title mt-3">{ch.title}</h3>
                <p className="dc-item-desc text-secondary mt-1 text-sm">{ch.description}</p>
                
                <div className="dc-item-meta mt-4 font-mono text-xs text-muted">
                  <span className="flex items-center gap-1"><Clock size={12} /> {ch.timeLimit / 60}m limit</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Users size={12} /> {ch.completedBy.toLocaleString()} entries</span>
                  <span>·</span>
                  <span>{ch.attempts}/{ch.maxAttempts} attempts</span>
                </div>
              </div>

              <div className="dc-item-action-col text-right">
                <div className="dc-reward font-mono text-xs mb-3">
                  <Zap size={12} style={{ color: 'var(--warning)', display: 'inline', marginRight: '4px' }} />
                  <strong style={{ color: 'var(--warning)' }}>+{ch.reward.xp} XP</strong>
                </div>
                {isComplete ? (
                  <span className="badge text-xs"><Lock size={10} style={{ marginRight: '4px' }} /> Finished</span>
                ) : (
                  <button className="btn btn-outline btn-sm" onClick={() => navigate('/battle')}>
                    Start Match <ChevronRight size={12} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .dc-wrapper {
          display: flex;
          flex-direction: column;
        }

        .dc-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .dc-timer {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          padding: 6px 14px;
          border-radius: var(--radius-sm);
        }

        /* Streak Row borderless */
        .dc-streak-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .streak-dots {
          display: flex;
          gap: 6px;
        }

        .streak-dot {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: var(--text-muted);
        }

        .streak-dot.active {
          border-color: var(--primary);
          color: var(--primary);
          background: var(--primary-dim);
        }

        /* Borderless List rows */
        .dc-list {
          display: flex;
          flex-direction: column;
        }

        .dc-list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 0;
          border-bottom: 1px solid var(--border-base);
          gap: 24px;
        }

        .dc-list-item:last-child {
          border-bottom: none;
        }

        .dc-item-main {
          flex: 1;
        }

        .dc-item-title {
          font-size: 16px;
          font-weight: 700;
        }

        .dc-item-desc {
          max-width: 640px;
          line-height: 1.5;
        }

        .dc-item-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dc-item-action-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          min-width: 140px;
        }

        @media (max-width: 768px) {
          .dc-list-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .dc-item-action-col {
            align-items: flex-start;
            min-width: auto;
            margin-top: 12px;
          }
        }
      `}</style>
    </div>
  );
}
