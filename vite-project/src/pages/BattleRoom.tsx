import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTimer } from '../hooks/useTimer';
import { currentUser, players, battleChallenges } from '../data/mockData';
import { Clock, Zap, Target, Sparkles, Send, Brain, Users, Check, Trash2, Save, Activity, Shield } from 'lucide-react';

type FlowPhase = 'reveal-countdown' | 'battle-active' | 'submitting-pipeline' | 'dim-verdict' | 'verdict-complete';

// Confetti Component for victory reveal
function VictoryConfetti() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#6366F1', '#4F46E5', '#A1A1AA', '#F4F4F5', '#3F3F46'];
    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string; rotation: number; rotSpeed: number }[] = [];
    for (let i = 0; i < 100; i++) {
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
  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 300 }} />;
}

export default function BattleRoom() {
  const navigate = useNavigate();
  const [flowPhase, setFlowPhase] = useState<FlowPhase>('reveal-countdown');
  const [revealCountdown, setRevealCountdown] = useState(3);
  const [prompt, setPrompt] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const { seconds, formatTime, pause } = useTimer(180, true);

  // Live Coach Scores
  const [creativity, setCreativity] = useState(60);
  const [structure, setStructure] = useState(70);
  const [clarity, setClarity] = useState(65);
  const [originality, setOriginality] = useState(55);

  // Live Activity feed states
  const [activityFeed, setActivityFeed] = useState<string>('Network latency stable: 24ms');

  // Pipeline loader status ticker
  const [pipelineIdx, setPipelineIdx] = useState(0);
  const pipelineSteps = [
    'Uploading Prompt...',
    'Prompt Locked.',
    'Waiting for Opponent...',
    'Opponent Submitted.',
    'Generating AI Response...',
    'Judge Evaluating...',
    'Comparing Results...',
    'Calculating Creativity...',
    'Calculating Originality...',
    'Preparing Score...',
  ];

  // Animated end scores
  const [myRevealScore, setMyRevealScore] = useState(0);
  const [oppRevealScore, setOppRevealScore] = useState(0);

  const opponent = players[0];
  const challenge = battleChallenges[0];

  // 1. Phase 1: Reveal countdown timer
  useEffect(() => {
    if (flowPhase !== 'reveal-countdown') return;
    if (revealCountdown <= 0) {
      setFlowPhase('battle-active');
      return;
    }
    const interval = setTimeout(() => {
      setRevealCountdown(prev => prev - 1);
    }, 1000);
    return () => clearTimeout(interval);
  }, [flowPhase, revealCountdown]);

  // 2. Real-time Live Activity ticker simulated variations
  useEffect(() => {
    if (flowPhase !== 'battle-active') return;
    const activities = [
      'Opponent started typing...',
      'Opponent edited prompt draft',
      'AI Judge synchronized evaluation parameters',
      'Creativity prediction updated: +12%',
      'Network stable: ping 24ms',
    ];
    const interval = setInterval(() => {
      const randomAct = activities[Math.floor(Math.random() * activities.length)];
      setActivityFeed(randomAct);
    }, 5000);
    return () => clearInterval(interval);
  }, [flowPhase]);

  // 3. Prompt statistics updates
  useEffect(() => {
    const trimmed = prompt.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(prompt.length);

    if (prompt.length > 10) {
      setCreativity(Math.min(95, 60 + Math.floor(prompt.length / 4)));
      setStructure(Math.min(98, 70 + (prompt.includes('.') ? 12 : 0) + (prompt.includes(',') ? 8 : 0)));
      setClarity(Math.min(100, 65 + (prompt.length > 40 ? 15 : 0)));
      setOriginality(Math.min(96, 55 + (prompt.length > 60 ? 18 : 0)));
    } else {
      setCreativity(60);
      setStructure(70);
      setClarity(65);
      setOriginality(55);
    }
  }, [prompt]);

  // 4. Submission Pipeline countdown ticker
  useEffect(() => {
    if (flowPhase !== 'submitting-pipeline') return;
    if (pipelineIdx >= pipelineSteps.length) {
      setFlowPhase('dim-verdict');
      return;
    }
    const timer = setTimeout(() => {
      setPipelineIdx(prev => prev + 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [flowPhase, pipelineIdx, pipelineSteps.length]);

  // 5. Phase 4: Dim Verdict score ticking counter animation
  useEffect(() => {
    if (flowPhase !== 'dim-verdict') return;
    let myCount = 0;
    let oppCount = 0;
    const interval = setInterval(() => {
      if (myCount < 92) myCount += 2;
      if (oppCount < 74) oppCount += 2;
      setMyRevealScore(Math.min(92, myCount));
      setOppRevealScore(Math.min(74, oppCount));

      if (myCount >= 92 && oppCount >= 74) {
        clearInterval(interval);
        setTimeout(() => setFlowPhase('verdict-complete'), 1000);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [flowPhase]);

  const handleSubmitPrompt = () => {
    pause();
    setFlowPhase('submitting-pipeline');
    setPipelineIdx(0);
  };

  const renderMeter = (val: number) => {
    const activeBlocks = Math.floor(val / 10);
    return (
      <span className="meter-blocks font-mono">
        {'█'.repeat(activeBlocks)}
        {'░'.repeat(10 - activeBlocks)}
      </span>
    );
  };

  return (
    <div className="battle-arena-page">
      
      {/* PHASE 1: CHALLENGE REVEAL COUNTDOWN */}
      {flowPhase === 'reveal-countdown' && (
        <div className="reveal-phase-overlay text-center flex flex-col justify-center items-center">
          <span className="badge badge-primary font-mono text-xs uppercase tracking-wider">Lobby Round One</span>
          <h1 className="reveal-heading mt-4 font-mono">Loading Arena Challenge...</h1>
          
          <div className="reveal-details-box mt-6 font-mono text-sm text-secondary">
            <span>Category: <strong>Creative Writing</strong></span>
            <span>·</span>
            <span>Judge: <strong>GPT-4.1 Evaluation Node</strong></span>
            <span>·</span>
            <span>Difficulty: <strong>Hard</strong></span>
          </div>

          <div className="reveal-counter mt-12 font-mono">
            <span className="reveal-countdown-number">{revealCountdown}</span>
          </div>
        </div>
      )}

      {/* PHASE 2: BATTLE ACTIVE */}
      {flowPhase === 'battle-active' && (
        <div className="arena-battle-view animate-fadeIn">
          {/* Top Status Bar */}
          <header className="arena-top-bar mb-6">
            <div className="top-bar-left font-mono text-xs text-muted">
              <span>ROUND ONE</span>
              <span className="bar-divider" />
              <span>Creative Writing</span>
              <span className="bar-divider" />
              <span>Hard Difficulty</span>
            </div>
            <div className="top-bar-center">
              <div className="top-bar-timer font-mono">
                <Clock size={12} />
                <span>{formatTime(seconds)}</span>
              </div>
            </div>
            <div className="top-bar-right font-mono text-xxs text-muted">
              <span>Ping: <strong>24ms</strong></span>
              <span className="bar-divider" />
              <span>Live: <strong>12,493 spec</strong></span>
            </div>
          </header>

          {/* Large Cinematic Challenge Card */}
          <section className="arena-challenge-panel card-bordered mb-8 animate-fadeInUp">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="badge badge-primary font-mono text-xxs">Active Challenge Verdict</span>
                <h2 className="text-2xl font-bold mt-2">The Flickering Warehouse</h2>
              </div>
              <div className="text-right">
                <span className="text-xxs text-muted font-mono">Prize Pool</span>
                <div className="text-sm font-bold text-accent-primary mt-0.5">+500 XP</div>
              </div>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              "{challenge}"
            </p>
            <div className="challenge-rules mt-4 border-top pt-4">
              <h4 className="text-xxs font-bold text-muted uppercase tracking-wider">Constraints & Rules</h4>
              <p className="text-xxs text-muted mt-1 leading-relaxed">
                Evaluated by GPT-4.1. Constraints: strict ABAB rhyme scheme, max 3 stanzas. Points awarded for originality and vocabulary contrast.
              </p>
            </div>
          </section>

          {/* Competitor VS cards */}
          <section className="arena-duel-banners mb-8">
            <div className="duel-card left">
              <div className="avatar avatar-md">{currentUser.avatar}</div>
              <div className="duel-meta">
                <div className="text-sm font-bold">{currentUser.displayName}</div>
                <div className="text-xxs text-muted font-mono">Lv. {currentUser.level} · {currentUser.rank}</div>
              </div>
              <div className="duel-badge font-mono text-xxs ml-auto">
                🔥 7 Streak
              </div>
            </div>

            <div className="duel-vs font-mono">VS</div>

            <div className="duel-card right">
              <div className="avatar avatar-md" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>{opponent.avatar}</div>
              <div className="duel-meta">
                <div className="text-sm font-bold">{opponent.displayName}</div>
                <div className="text-xxs text-muted font-mono">Lv. 39 · {opponent.rank}</div>
              </div>
              <div className="duel-badge font-mono text-xxs ml-auto text-success">
                Typing...
              </div>
            </div>
          </section>

          {/* Main Workspace Layout */}
          <div className="arena-workspace-layout">
            
            {/* Left/Center Workspace Col */}
            <div className="arena-main-workspace">
              {/* Activity Ticker Feed */}
              <div className="activity-ticker mb-4">
                <span className="live-dot animate-pulse" />
                <span className="font-mono text-xxs text-secondary">{activityFeed}</span>
              </div>

              {/* Premium Prompt Editor */}
              <div className="editor-card card-bordered">
                <div className="editor-card-header">
                  <div className="flex items-center gap-2">
                    <Sparkles size={12} className="text-accent-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">Prompt Interface</span>
                  </div>
                  <div className="editor-card-metrics font-mono text-xxs text-muted">
                    <span>{wordCount} Words</span>
                    <span>·</span>
                    <span>{charCount} Characters</span>
                  </div>
                </div>

                <textarea
                  className="editor-textarea-field"
                  placeholder="Enter your prompt configurations here..."
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  autoFocus
                />

                <div className="editor-card-footer">
                  <span className="footer-tip-lbl font-mono text-xxs">AI Helper:</span>
                  <span className="footer-tip-txt text-xxs text-muted">
                    {prompt.length < 15 
                      ? 'Describe parameters and styles clearly.' 
                      : 'Tip: Add concrete adjectives to strengthen creativity scores.'}
                  </span>
                </div>
              </div>

              {/* Bottom Actions Toolbar */}
              <div className="editor-actions-row mt-4">
                <button className="btn btn-outline btn-sm" onClick={() => setPrompt('')}>
                  Reset
                </button>
                <button className="btn btn-outline btn-sm">
                  Save Draft
                </button>
                <button
                  className="btn btn-accent btn-lg submit-btn font-bold ml-auto"
                  disabled={!prompt.trim()}
                  onClick={handleSubmitPrompt}
                >
                  <Send size={13} fill="currentColor" />
                  <span>Submit Prompt</span>
                </button>
              </div>
            </div>

            {/* Right evaluations column */}
            <div className="arena-sidebar-col">
              {/* AI Coach */}
              <div className="sidebar-group card-bordered mb-6">
                <h3 className="sidebar-group-title font-mono text-xs uppercase tracking-wider">AI Coach Panel</h3>
                
                <div className="coach-metrics mt-6">
                  <div className="coach-metric-row">
                    <div className="flex justify-between text-xxs mb-1.5">
                      <span className="text-muted">Creativity</span>
                      <span className="font-mono text-secondary">{creativity}%</span>
                    </div>
                    <div className="meter-wrapper">
                      {renderMeter(creativity)}
                    </div>
                  </div>

                  <div className="coach-metric-row mt-4">
                    <div className="flex justify-between text-xxs mb-1.5">
                      <span className="text-muted">Structure</span>
                      <span className="font-mono text-secondary">{structure}%</span>
                    </div>
                    <div className="meter-wrapper">
                      {renderMeter(structure)}
                    </div>
                  </div>

                  <div className="coach-metric-row mt-4">
                    <div className="flex justify-between text-xxs mb-1.5">
                      <span className="text-muted">Clarity</span>
                      <span className="font-mono text-secondary">{clarity}%</span>
                    </div>
                    <div className="meter-wrapper">
                      {renderMeter(clarity)}
                    </div>
                  </div>

                  <div className="coach-metric-row mt-4">
                    <div className="flex justify-between text-xxs mb-1.5">
                      <span className="text-muted">Originality</span>
                      <span className="font-mono text-secondary">{originality}%</span>
                    </div>
                    <div className="meter-wrapper">
                      {renderMeter(originality)}
                    </div>
                  </div>
                </div>

                <div className="coach-checklist mt-8 border-top pt-6">
                  <h4 className="text-xxs font-bold text-muted uppercase tracking-wider mb-3">Live Checklist</h4>
                  <div className="checklist-items">
                    <div className="checklist-row">
                      <span className="check-box active"><Check size={9} /></span>
                      <span className="text-xxs text-secondary">ABAB Rhyme scheme</span>
                    </div>
                    <div className="checklist-row mt-2">
                      <span className="check-box active"><Check size={9} /></span>
                      <span className="text-xxs text-secondary">Negative words rules met</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Judge parameters */}
              <div className="sidebar-group card-bordered">
                <h3 className="sidebar-group-title font-mono text-xs uppercase tracking-wider">Evaluation Weights</h3>
                <div className="judge-weights-list mt-6">
                  <div className="weight-row text-xxs">
                    <span className="text-muted">Originality</span>
                    <span className="font-mono font-semibold">30%</span>
                  </div>
                  <div className="weight-row text-xxs mt-2.5">
                    <span className="text-muted">Prompt Logic</span>
                    <span className="font-mono font-semibold">25%</span>
                  </div>
                  <div className="weight-row text-xxs mt-2.5">
                    <span className="text-muted">Creativity</span>
                    <span className="font-mono font-semibold">20%</span>
                  </div>
                  <div className="weight-row text-xxs mt-2.5">
                    <span className="text-muted">Rule Compliance</span>
                    <span className="font-mono font-semibold">15%</span>
                  </div>
                  <div className="weight-row text-xxs mt-2.5">
                    <span className="text-muted">Structure</span>
                    <span className="font-mono font-semibold">10%</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* PHASE 3: SUBMITTING PIPELINE LOOPS */}
      {flowPhase === 'submitting-pipeline' && (
        <div className="pipeline-phase-overlay text-center flex flex-col justify-center items-center">
          <div className="match-loader-box">
            <div className="match-spinner">
              <div className="match-spinner-circle" />
              <div className="match-spinner-inner" />
            </div>
          </div>
          
          <span className="match-status-tag font-mono">Submission Pipeline</span>
          <h2 className="match-status-title mt-3 font-mono">
            {pipelineSteps[pipelineIdx] || 'Processing verdict...'}
          </h2>
          <p className="text-xxs text-muted mt-2">Connecting evaluation engine.</p>
        </div>
      )}

      {/* PHASE 4: LIGHTS DIM VERDICT REVEAL */}
      {(flowPhase === 'dim-verdict' || flowPhase === 'verdict-complete') && (
        <div className="verdict-dim-overlay text-center flex flex-col justify-center items-center animate-fadeIn">
          {flowPhase === 'verdict-complete' && <VictoryConfetti />}

          <div className="verdict-card card-bordered animate-scaleIn">
            <div className="verdict-judge-icon mb-4">
              <Brain size={36} className="text-accent-primary" />
            </div>
            
            <h2 className="text-xl font-bold tracking-wide mb-8">AI Judge Verdict</h2>

            {/* Score Counts comparison */}
            <div className="verdict-scores-comparison mb-8">
              <div className="score-block">
                <span className="text-xxs text-muted font-mono">Your Score</span>
                <h3 className="score-val font-mono text-3xl mt-2 text-accent-primary">
                  {myRevealScore}
                </h3>
              </div>
              <div className="score-vs font-mono text-muted">VS</div>
              <div className="score-block">
                <span className="text-xxs text-muted font-mono">Opponent</span>
                <h3 className="score-val font-mono text-3xl mt-2">
                  {oppRevealScore}
                </h3>
              </div>
            </div>

            {/* Winner banner */}
            {flowPhase === 'verdict-complete' && (
              <div className="verdict-winner-reveal animate-fadeIn">
                <span className="badge badge-primary font-mono text-xxs uppercase tracking-wider mb-2">Verdict Victory</span>
                <h1 className="text-2xl font-bold text-success">You Won!</h1>
                <p className="text-xs text-muted mt-1">+500 XP stand reward</p>

                <div className="mt-8 flex justify-center">
                  <button className="btn btn-primary btn-sm" onClick={() => navigate('/victory')}>
                    Continue
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .battle-arena-page {
          min-height: 100vh;
          background: #09090B;
          color: var(--text-primary);
          position: relative;
        }

        /* Phase 1: Reveal Overlay */
        .reveal-phase-overlay {
          min-height: 100vh;
          padding: 32px 24px;
          background: #09090B;
        }

        .reveal-heading {
          font-size: 24px;
          font-weight: 700;
        }

        .reveal-details-box {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .reveal-countdown-number {
          font-size: 96px;
          font-weight: 800;
          color: var(--primary);
          line-height: 1;
        }

        /* Top Status Bar */
        .arena-top-bar {
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-base);
        }

        .top-bar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bar-divider {
          width: 1px;
          height: 10px;
          background: var(--border-base);
        }

        .top-bar-timer {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .top-bar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Challenge Panel */
        .arena-challenge-panel {
          padding: 24px;
        }

        /* Duel banners */
        .arena-duel-banners {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .duel-card {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          background: var(--bg-surface);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
        }

        .duel-meta {
          display: flex;
          flex-direction: column;
        }

        .duel-badge {
          margin-left: auto;
          font-weight: 600;
        }

        .duel-vs {
          font-size: 11px;
          font-weight: 800;
          color: var(--text-muted);
        }

        /* Workspace Grid */
        .arena-workspace-layout {
          display: grid;
          grid-template-columns: 1fr 260px;
          gap: 24px;
        }

        .arena-main-workspace {
          display: flex;
          flex-direction: column;
        }

        .activity-ticker {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .live-dot {
          width: 4px;
          height: 4px;
          background: var(--primary);
          border-radius: 50%;
        }

        /* Editor Card */
        .editor-card {
          padding: 0;
        }

        .editor-card-header {
          padding: 12px 20px;
          border-bottom: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .editor-textarea-field {
          width: 100%;
          height: 220px;
          background: transparent;
          border: none;
          outline: none;
          padding: 20px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-primary);
          resize: none;
          line-height: 1.6;
        }

        .editor-card-footer {
          padding: 12px 20px;
          border-top: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .editor-actions-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Sidebar Column */
        .arena-sidebar-col {
          align-self: start;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .sidebar-group {
          padding: 20px;
        }

        .sidebar-group-title {
          color: var(--text-muted);
        }

        .coach-metrics {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .meter-blocks {
          color: var(--primary);
          font-size: 12px;
          letter-spacing: 0.1em;
        }

        .checklist-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .checklist-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .check-box {
          width: 14px;
          height: 14px;
          border-radius: 2px;
          border: 1px solid var(--border-base);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .check-box.active {
          border-color: var(--primary);
          background: var(--primary);
          color: white;
        }

        .judge-weights-list {
          display: flex;
          flex-direction: column;
        }

        .weight-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 6px;
        }

        /* Pipeline overlay */
        .pipeline-phase-overlay {
          min-height: 100vh;
          padding: 32px 24px;
          background: #09090B;
        }

        .match-loader-box {
          width: 64px;
          height: 64px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .match-spinner {
          position: relative;
          width: 48px;
          height: 48px;
        }

        .match-spinner-circle {
          position: absolute;
          inset: 0;
          border: 1px solid var(--border-base);
          border-radius: 50%;
        }

        .match-spinner-inner {
          position: absolute;
          inset: -2px;
          border: 1px solid transparent;
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        /* Verdict Dim Overlay */
        .verdict-dim-overlay {
          position: fixed;
          inset: 0;
          background: rgba(9, 9, 11, 0.95);
          z-index: 200;
          padding: 32px 24px;
        }

        .verdict-card {
          width: 100%;
          max-width: 400px;
          padding: 40px 32px;
          background: var(--bg-surface);
        }

        .verdict-judge-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 1px solid var(--border-base);
          background: var(--bg-base);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .verdict-scores-comparison {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          border-top: 1px solid var(--border-base);
          border-bottom: 1px solid var(--border-base);
          padding: 20px 0;
        }

        .score-block {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .text-xxs {
          font-size: 10px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 900px) {
          .arena-workspace-layout {
            grid-template-columns: 1fr;
          }
          .arena-duel-banners {
            flex-direction: column;
            gap: 12px;
          }
          .duel-vs {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
