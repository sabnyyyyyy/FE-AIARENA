import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, TrendingUp, Zap, ChevronRight, Sparkles, Target } from 'lucide-react';
import { currentUser, players, aiJudgeFeedback } from '../data/mockData';

function AnimatedScore({ target, color, delay }: { target: number; color: string; delay: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      let cur = 0;
      const interval = setInterval(() => {
        cur += 2;
        if (cur >= target) { cur = target; clearInterval(interval); }
        setVal(cur);
      }, 15);
    }, delay);
    return () => clearTimeout(t);
  }, [target, delay]);
  return <span style={{ color, fontFamily: 'var(--font-mono)', fontSize: '40px', fontWeight: 700 }}>{val}</span>;
}

function ScoreBar({ label, myScore, oppScore, delay }: { label: string; myScore: number; oppScore: number; delay: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div className="judge-score-row" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(8px)', transition: 'all var(--transition-base)' }}>
      <div className="judge-score-label">{label}</div>
      <div className="judge-score-bars">
        <div className="judge-bar-wrapper">
          <div className="judge-bar left" style={{ width: show ? `${myScore}%` : '0%', background: 'var(--primary)' }} />
          <span className="judge-bar-val left-val font-mono">{myScore}</span>
        </div>
        <div className="judge-bar-wrapper">
          <div className="judge-bar right" style={{ width: show ? `${oppScore}%` : '0%', background: 'var(--border-strong)' }} />
          <span className="judge-bar-val right-val font-mono">{oppScore}</span>
        </div>
      </div>
    </div>
  );
}

export default function JudgeResult() {
  const navigate = useNavigate();
  const opponent = players[0];
  const f = aiJudgeFeedback;

  return (
    <div className="judge-wrapper animate-fadeIn">
      {/* Header */}
      <div className="judge-header mb-8">
        <h1 className="text-3xl font-bold tracking-wide">AI Judge Verdict</h1>
        <p className="text-sm text-muted mt-1">Detailed evaluation metrics and prompt feedback.</p>
      </div>

      {/* Score Comparison (Typographic, borderless columns) */}
      <div className="judge-comparison mb-12">
        <div className="judge-score-block">
          <div className="avatar avatar-lg">{currentUser.avatar}</div>
          <div className="text-sm font-bold mt-3">{currentUser.displayName}</div>
          <div className="text-xs text-muted font-mono">{currentUser.rank}</div>
          <div className="mt-4">
            <AnimatedScore target={f.winner.overall} color="var(--primary)" delay={300} />
          </div>
          <span className="badge badge-primary mt-2">Winner</span>
        </div>

        <div className="judge-vs-line">
          <div className="vs-circle">VS</div>
        </div>

        <div className="judge-score-block">
          <div className="avatar avatar-lg">{opponent.avatar}</div>
          <div className="text-sm font-bold mt-3">{opponent.displayName}</div>
          <div className="text-xs text-muted font-mono">{opponent.rank}</div>
          <div className="mt-4">
            <AnimatedScore target={f.loser.overall} color="var(--text-secondary)" delay={300} />
          </div>
          <span className="badge mt-2">Defeated</span>
        </div>
      </div>

      {/* Score Breakdown lists */}
      <div className="judge-breakdown-section mb-12">
        <h3 className="section-title mb-6">Evaluation Criteria</h3>
        <ScoreBar label="Creativity" myScore={f.winner.creativity} oppScore={f.loser.creativity} delay={400} />
        <ScoreBar label="Accuracy" myScore={f.winner.accuracy} oppScore={f.loser.accuracy} delay={600} />
        <ScoreBar label="Style" myScore={f.winner.style} oppScore={f.loser.style} delay={800} />
        <ScoreBar label="Impact" myScore={f.winner.impact} oppScore={f.loser.impact} delay={1000} />
      </div>

      {/* Asymmetric Feedback Split columns */}
      <div className="judge-feedback-split mb-12">
        <div className="feedback-col-left">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-accent-primary" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Your Feedback</h4>
          </div>
          <p className="text-sm text-secondary leading-relaxed">{f.winner.feedback}</p>
        </div>

        <div className="feedback-col-divider" />

        <div className="feedback-col-right">
          <div className="flex items-center gap-2 mb-3">
            <Target size={14} className="text-muted" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Opponent Feedback</h4>
          </div>
          <p className="text-sm text-secondary leading-relaxed">{f.loser.feedback}</p>
        </div>
      </div>

      {/* XP & Rewards standings */}
      <div className="judge-rewards-row mb-12">
        <div className="reward-item">
          <Zap size={16} className="text-gold" />
          <div>
            <div className="reward-val font-mono">+450 XP</div>
            <div className="reward-lbl">Experience Points</div>
          </div>
        </div>
        <div className="reward-item">
          <TrendingUp size={16} className="text-success" />
          <div>
            <div className="reward-val font-mono">+24 Elo</div>
            <div className="reward-lbl">Rating Standings</div>
          </div>
        </div>
        <div className="reward-item">
          <Trophy size={16} className="text-accent-primary" />
          <div>
            <div className="reward-val font-mono">7 Streak</div>
            <div className="reward-lbl">Lobby Win Streak</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="judge-actions">
        <button className="btn btn-outline btn-lg" onClick={() => navigate('/dashboard')}>Back to Lobby</button>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/victory')}>
          Victory Screen <ChevronRight size={14} />
        </button>
      </div>

      <style>{`
        .judge-wrapper {
          display: flex;
          flex-direction: column;
        }

        .judge-header {
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 24px;
        }

        /* Borderless comparison blocks */
        .judge-comparison {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 32px;
          align-items: center;
          padding: 32px 0;
          border-bottom: 1px solid var(--border-base);
        }

        .judge-score-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .judge-vs-line {
          position: relative;
          width: 1px;
          height: 140px;
          background: var(--border-base);
        }

        .vs-circle {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          background: #09090B;
          padding: 8px 0;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
        }

        .judge-score-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }

        .judge-score-label {
          width: 100px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .judge-score-bars {
          flex: 1;
          display: flex;
          gap: 8px;
        }

        .judge-bar-wrapper {
          flex: 1;
          position: relative;
          height: 24px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .judge-bar {
          height: 100%;
          transition: width 0.8s ease;
        }

        .judge-bar-val {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 11px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .left-val { right: 8px; }
        .right-val { right: 8px; }

        .judge-breakdown-section {
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 32px;
        }

        /* Asymmetric Split Feedback */
        .judge-feedback-split {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 32px;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 32px;
        }

        .feedback-col-left, .feedback-col-right {
          display: flex;
          flex-direction: column;
        }

        .feedback-col-divider {
          width: 1px;
          background: var(--border-base);
          align-self: stretch;
        }

        /* Rewards Row */
        .judge-rewards-row {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 32px;
          gap: 24px;
        }

        .reward-item {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .reward-val {
          font-size: 16px;
          font-weight: 700;
        }

        .reward-lbl {
          font-size: 11px;
          color: var(--text-muted);
        }

        .judge-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .judge-comparison {
            grid-template-columns: 1fr;
          }
          .judge-vs-line {
            display: none;
          }
          .judge-feedback-split {
            grid-template-columns: 1fr;
          }
          .feedback-col-divider {
            display: none;
          }
          .judge-rewards-row {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
