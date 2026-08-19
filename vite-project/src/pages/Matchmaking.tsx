import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTimer } from '../hooks/useTimer';
import { currentUser, players } from '../data/mockData';
import { Shield, Users, Clock, X, Check, Activity } from 'lucide-react';

type MatchPhase = 'searching' | 'ready-check' | 'battle-intro';

export default function Matchmaking() {
  const navigate = useNavigate();
  
  // State Machine
  const [phase, setPhase] = useState<MatchPhase>('searching');
  const [status, setStatus] = useState('Initiating network handshake...');
  
  // Searching timer
  const searchTimer = useTimer(0, true); // Count up
  
  // Ready check timer
  const [readyCountdown, setReadyCountdown] = useState(10);
  const [myAccepted, setMyAccepted] = useState(false);
  const [oppAccepted, setOppAccepted] = useState(false);

  // Battle intro timer
  const [introCountdown, setIntroCountdown] = useState(3);

  const opponent = players[0];

  // 1. Searching simulation
  useEffect(() => {
    if (phase !== 'searching') return;

    const statuses = [
      'Finding creators in Diamond II...',
      'Matching prompt history...',
      'Synchronizing neural battleground parameters...',
    ];

    const intervals = statuses.map((text, idx) =>
      setTimeout(() => setStatus(text), (idx + 1) * 1500)
    );

    const opponentFoundTimer = setTimeout(() => {
      setPhase('ready-check');
      setReadyCountdown(10);
    }, 4500);

    return () => {
      intervals.forEach(clearTimeout);
      clearTimeout(opponentFoundTimer);
    };
  }, [phase]);

  // 2. Ready Check countdown timer
  useEffect(() => {
    if (phase !== 'ready-check') return;
    if (readyCountdown <= 0) {
      // Countdown expired: decline and return to Quick Match configure
      navigate('/quick-match');
      return;
    }

    const interval = setInterval(() => {
      setReadyCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, readyCountdown, navigate]);

  // Mock opponent accepting automatically after player accepts
  useEffect(() => {
    if (phase !== 'ready-check') return;
    if (myAccepted && !oppAccepted) {
      const timer = setTimeout(() => {
        setOppAccepted(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [phase, myAccepted, oppAccepted]);

  // Transition to battle intro when both accept
  useEffect(() => {
    if (phase !== 'ready-check') return;
    if (myAccepted && oppAccepted) {
      const timer = setTimeout(() => {
        setPhase('battle-intro');
        setIntroCountdown(3);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [phase, myAccepted, oppAccepted]);

  // 3. Battle Intro countdown timer
  useEffect(() => {
    if (phase !== 'battle-intro') return;
    if (introCountdown <= 0) {
      navigate('/battle');
      return;
    }

    const interval = setInterval(() => {
      setIntroCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, introCountdown, navigate]);

  const handleAccept = () => {
    setMyAccepted(true);
  };

  const handleDecline = () => {
    navigate('/quick-match');
  };

  return (
    <div className="match-screen animate-fadeIn">
      {/* Background grids */}
      <div className="match-bg">
        <div className="grid-overlay" />
      </div>

      <div className="match-content-wrapper">
        
        {/* PHASE 1: SEARCHING QUEUE */}
        {phase === 'searching' && (
          <div className="search-phase-view text-center">
            <div className="match-loader-box">
              <div className="match-spinner">
                <div className="match-spinner-circle" />
                <div className="match-spinner-inner" />
              </div>
            </div>
            
            <span className="match-status-tag font-mono">Searching Arena</span>
            <h2 className="match-status-title mt-3 font-mono">{status}</h2>
            
            <div className="match-timer mt-4 font-mono text-xs text-secondary">
              Queue elapsed: <strong>{searchTimer.formatTime(searchTimer.seconds)}</strong>
            </div>

            <div className="match-actions mt-12">
              <button className="btn btn-outline btn-lg" onClick={handleDecline}>
                <X size={13} />
                <span>Cancel Queue</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE 2: READY CHECK (Modal and player comparisons) */}
        {phase === 'ready-check' && (
          <div className="ready-phase-view text-center animate-fadeInUp">
            <span className="match-status-tag font-mono">Match Found</span>
            <h2 className="text-3xl font-bold mt-2">Opponent Located</h2>
            
            {/* Countdown timer bar */}
            <div className="ready-countdown-bar mt-4 mb-12">
              <div className="ready-countdown-text font-mono text-xs mb-2">
                Accept match within <strong>{readyCountdown}s</strong>
              </div>
              <div className="progress">
                <div className="progress-fill" style={{ width: `${readyCountdown * 10}%`, background: 'var(--primary)', transition: 'width 1s linear' }} />
              </div>
            </div>

            {/* Duel player comparison layout */}
            <div className="ready-players-duel">
              {/* Me */}
              <div className="duel-player-card">
                <div className="avatar avatar-xl duel-avatar">{currentUser.avatar}</div>
                <h4 className="duel-player-name mt-3">{currentUser.displayName}</h4>
                <span className="badge mt-1">{currentUser.rank}</span>
                <div className="accept-status mt-4">
                  {myAccepted ? (
                    <span className="text-success font-mono text-xs flex items-center gap-1.5 justify-center"><Check size={12} /> Accepted</span>
                  ) : (
                    <span className="text-muted font-mono text-xs">Waiting...</span>
                  )}
                </div>
              </div>

              <div className="duel-vs font-mono">VS</div>

              {/* Opponent */}
              <div className="duel-player-card">
                <div className="avatar avatar-xl duel-avatar" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>{opponent.avatar}</div>
                <h4 className="duel-player-name mt-3">{opponent.displayName}</h4>
                <span className="badge mt-1">{opponent.rank}</span>
                <div className="accept-status mt-4">
                  {oppAccepted ? (
                    <span className="text-success font-mono text-xs flex items-center gap-1.5 justify-center"><Check size={12} /> Ready</span>
                  ) : (
                    <span className="text-muted font-mono text-xs">Waiting...</span>
                  )}
                </div>
              </div>
            </div>

            {/* Match details summaries */}
            <div className="ready-match-details mt-8">
              <div className="detail-item font-mono text-xxs">
                <span className="text-muted">Lobby Ping:</span> <strong>24ms</strong>
              </div>
              <div className="detail-item font-mono text-xxs">
                <span className="text-muted">Lobby Mode:</span> <strong>Ranked 1v1</strong>
              </div>
              <div className="detail-item font-mono text-xxs">
                <span className="text-muted">Category:</span> <strong>Creative Writing</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="ready-actions mt-12">
              <button className="btn btn-outline btn-lg" onClick={handleDecline} disabled={myAccepted}>
                Decline Match
              </button>
              <button className="btn btn-accent btn-lg" onClick={handleAccept} disabled={myAccepted}>
                Accept Match
              </button>
            </div>
          </div>
        )}

        {/* PHASE 3: BATTLE INTRO COUNTDOWN */}
        {phase === 'battle-intro' && (
          <div className="intro-phase-view text-center animate-fadeIn">
            <span className="match-status-tag font-mono">Handshake complete</span>
            
            <div className="intro-duel mt-6">
              <div className="intro-player">
                <div className="avatar avatar-xl">{currentUser.avatar}</div>
                <span className="text-sm font-bold mt-2">{currentUser.displayName}</span>
              </div>
              <div className="intro-vs font-mono text-2xl">VS</div>
              <div className="intro-player">
                <div className="avatar avatar-xl" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>{opponent.avatar}</div>
                <span className="text-sm font-bold mt-2">{opponent.displayName}</span>
              </div>
            </div>

            {/* Large cinematic countdown */}
            <div className="intro-countdown mt-12 font-mono">
              <span className="countdown-number">{introCountdown}</span>
              <p className="countdown-label mt-2">Battle Starts In...</p>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .match-screen {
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

        .match-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.005) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.005) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .match-content-wrapper {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 520px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Spinner */
        .match-loader-box {
          width: 96px;
          height: 96px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .match-spinner {
          position: relative;
          width: 64px;
          height: 64px;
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

        .match-status-tag {
          font-size: 11px;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .match-status-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        /* Ready Check Page */
        .ready-countdown-bar {
          width: 100%;
          max-width: 320px;
          margin: 16px auto;
        }

        .ready-players-duel {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
          gap: 24px;
        }

        .duel-player-card {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 24px 16px;
          border: 1px solid var(--border-base);
          border-radius: var(--radius-md);
          background: var(--bg-surface);
        }

        .duel-avatar {
          border-radius: var(--radius-sm);
        }

        .duel-player-name {
          font-size: 14px;
          font-weight: 700;
        }

        .duel-vs {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-muted);
        }

        .ready-match-details {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          border-top: 1px solid var(--border-base);
          border-bottom: 1px solid var(--border-base);
          padding: 12px 0;
          margin-top: 32px;
        }

        .detail-item {
          color: var(--text-secondary);
        }

        .ready-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        /* Battle Intro Overlay */
        .intro-duel {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          margin-top: 32px;
        }

        .intro-player {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .intro-countdown {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .countdown-number {
          font-size: 80px;
          font-weight: 800;
          color: var(--primary);
          line-height: 1;
        }

        .countdown-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }

        .text-xxs {
          font-size: 10px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
