import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Star, TrendingUp, Zap, ChevronRight, Share2, Swords, ArrowUp } from 'lucide-react';
import { currentUser } from '../data/mockData';

function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#6366F1', '#4F46E5', '#3F3F46', '#27272A', '#F4F4F5', '#A1A1AA'];
    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string; rotation: number; rotSpeed: number }[] = [];
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width, y: -20 - Math.random() * 200,
        vx: (Math.random() - 0.5) * 3, vy: Math.random() * 2 + 2,
        size: Math.random() * 6 + 3, color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360, rotSpeed: (Math.random() - 0.5) * 8,
      });
    }
    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.rotation += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.4);
        ctx.restore();
      });
      if (particles.some(p => p.y < canvas.height + 50)) animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 10 }} />;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    const t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [value]);
  return <>{display}</>;
}

export default function VictoryScreen() {
  const navigate = useNavigate();

  return (
    <div className="victory-page animate-fadeIn">
      <Confetti />
      
      <div className="victory-container">
        {/* Trophy icon */}
        <div className="victory-trophy-box mb-6">
          <Trophy size={48} className="text-accent-primary" />
        </div>

        {/* Title */}
        <div className="victory-title text-center mb-12">
          <span className="badge badge-primary font-mono text-xs uppercase tracking-wider">Verdict Verdict</span>
          <h1 className="text-5xl font-black mt-3">Victory</h1>
          <p className="text-sm text-secondary mt-2">
            You defeated <strong>Quantum Pen</strong> · final score <strong>92</strong> to <strong>74</strong>
          </p>
        </div>

        {/* Stats metrics list (No cards, simple text items separated by vertical dividers) */}
        <div className="victory-metrics mb-12">
          <div className="metric-item">
            <span className="metric-val font-mono text-accent-primary">+<AnimatedNumber value={450} /></span>
            <span className="metric-lbl">XP Reward</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-item">
            <span className="metric-val font-mono text-success">+<AnimatedNumber value={24} /></span>
            <span className="metric-lbl">Elo Rating</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-item">
            <span className="metric-val font-mono"><AnimatedNumber value={7} /></span>
            <span className="metric-lbl">Streak</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-item">
            <span className="metric-val font-mono">Lv.<AnimatedNumber value={42} /></span>
            <span className="metric-lbl">Level Tier</span>
          </div>
        </div>

        {/* Rank Progression */}
        <div className="victory-progression mb-12">
          <div className="flex justify-between text-xs text-muted mb-2 font-mono">
            <span>Diamond II Status</span>
            <span>2,847 / 3,000 Elo</span>
          </div>
          <div className="progress">
            <div className="progress-fill" style={{ width: '84.2%' }} />
          </div>
          <div className="flex justify-between items-center mt-3 text-xs">
            <span className="badge">💎 Diamond II</span>
            <span className="text-success font-mono">153 Elo to Diamond I</span>
          </div>
        </div>

        {/* Badge unlock details (Simple inline, no card wrap) */}
        <div className="victory-badge-unlock mb-12">
          <div className="flex items-center gap-3">
            <span className="badge-icon">🔥</span>
            <div className="text-left">
              <div className="text-xs font-bold">Unlocking: Streak Master</div>
              <p className="text-xxs text-muted mt-0.5">Achieve a 7-win streak in active lobbies</p>
            </div>
            <span className="badge text-xxs font-mono" style={{ marginLeft: 'auto' }}>Epic</span>
          </div>
        </div>

        {/* Action button rows */}
        <div className="victory-actions">
          <button className="btn btn-outline btn-lg" onClick={() => navigate('/result')}>
            View details
          </button>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/quick-match')}>
            Play Again
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => navigate('/dashboard')}>
            Share
          </button>
        </div>
      </div>

      <style>{`
        .victory-page {
          min-height: 100vh;
          background: #09090B;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 40px 24px;
        }

        .victory-container {
          position: relative;
          z-index: 20;
          max-width: 480px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .victory-trophy-box {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-sm);
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Borderless metrics row */
        .victory-metrics {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          border-top: 1px solid var(--border-base);
          border-bottom: 1px solid var(--border-base);
          padding: 20px 0;
        }

        .metric-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
        }

        .metric-val {
          font-size: 20px;
          font-weight: 700;
        }

        .metric-lbl {
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 2px;
        }

        .metric-divider {
          width: 1px;
          height: 24px;
          background: var(--border-base);
        }

        .victory-progression {
          width: 100%;
        }

        .victory-badge-unlock {
          width: 100%;
          border-top: 1px solid var(--border-base);
          border-bottom: 1px solid var(--border-base);
          padding: 16px 0;
        }

        .badge-icon {
          font-size: 24px;
        }

        .victory-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .text-xxs {
          font-size: 10px;
        }
      `}</style>
    </div>
  );
}
