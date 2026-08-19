import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, TrendingUp, Lightbulb, MessageSquare, ChevronRight, Zap } from 'lucide-react';
import { coachTips } from '../data/mockData';

export default function CoachPanel() {
  const navigate = useNavigate();
  const [chat, setChat] = useState([
    { role: 'coach', text: 'Hello! I am your AI Coach. Drop a prompt or describe a creative hurdle you are facing and I\'ll help refine it.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setChat(prev => [
      ...prev,
      { role: 'user', text: input },
      { role: 'coach', text: 'Excellent query. To make that prompt more competitive, specify constraints: dictate the sentence structures and outline exact formatting rules.' }
    ]);
    setInput('');
  };

  return (
    <div className="coach-wrapper animate-fadeIn">
      {/* Editorial Header */}
      <div className="coach-header mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">AI Coach</h1>
          <p className="text-sm text-muted mt-1">Personalized prompting evaluation and real-time battle tips.</p>
        </div>
      </div>

      <div className="coach-layout-grid">
        {/* Left Column: Pattern Analysis & Tips list */}
        <div className="coach-main-col">
          {/* Recent Pattern Analysis */}
          <div className="coach-section">
            <h3 className="coach-section-title">01 · Battle Analysis</h3>
            <div className="analysis-box mt-4">
              <p className="text-sm text-secondary leading-relaxed">
                I've analyzed your last 10 battles. Your strength lies in <strong>Creative Writing</strong> (82% win rate), but you struggle slightly in <strong>Code</strong> (61% win rate). 
                <br/><br/>
                <strong>Key observation:</strong> When generating code prompts, you often omit edge cases and specific input constraints. Adding these parameters increases code accuracy significantly.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="badge badge-primary">Strength: Narrative Tension</span>
                <span className="badge">Weakness: Edge Case Specification</span>
              </div>
            </div>
          </div>

          {/* Actionable Tips (No cards, flat borderless row items) */}
          <div className="coach-section mt-8">
            <h3 className="coach-section-title">02 · Actionable Insights</h3>
            <div className="tips-list">
              {coachTips.map((tip, idx) => (
                <div key={idx} className="tip-row-item">
                  <div className="flex justify-between items-center mb-1">
                    <span className="badge badge-primary font-mono text-xs">{tip.category}</span>
                    <span className="text-xs font-bold text-success">{tip.score}</span>
                  </div>
                  <p className="text-sm text-secondary">{tip.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Coach Interactive Chat Box */}
        <div className="coach-chat-col">
          <div className="coach-chat-card card-bordered">
            <h3 className="chat-title font-mono text-xs uppercase tracking-wider mb-4">Prompt Sandbox</h3>
            <div className="chat-messages">
              {chat.map((msg, i) => (
                <div key={i} className={`chat-bubble-row ${msg.role}`}>
                  <div className="chat-bubble">
                    <p className="text-xs">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSend} className="chat-input-form mt-4">
              <input
                type="text"
                placeholder="Ask your coach..."
                className="input chat-input"
                value={input}
                onChange={e => setInput(e.target.value)}
              />
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .coach-wrapper {
          display: flex;
          flex-direction: column;
        }

        .coach-layout-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 48px;
        }

        .coach-main-col {
          display: flex;
          flex-direction: column;
        }

        .coach-section {
          display: flex;
          flex-direction: column;
        }

        .coach-section-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .analysis-box {
          line-height: 1.6;
        }

        .tips-list {
          display: flex;
          flex-direction: column;
        }

        .tip-row-item {
          padding: 16px 0;
          border-bottom: 1px solid var(--border-dim);
        }

        .tip-row-item:last-child {
          border-bottom: none;
        }

        /* Right Column Chat Sandbox */
        .coach-chat-col {
          align-self: start;
        }

        .coach-chat-card {
          display: flex;
          flex-direction: column;
          min-height: 380px;
          justify-content: space-between;
        }

        .chat-title {
          color: var(--text-muted);
        }

        .chat-messages {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 240px;
          overflow-y: auto;
          padding-right: 4px;
        }

        .chat-bubble-row {
          display: flex;
          width: 100%;
        }

        .chat-bubble-row.coach {
          justify-content: flex-start;
        }

        .chat-bubble-row.user {
          justify-content: flex-end;
        }

        .chat-bubble {
          max-width: 85%;
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          line-height: 1.4;
        }

        .coach .chat-bubble {
          background: var(--bg-input);
          color: var(--text-primary);
          border: 1px solid var(--border-base);
        }

        .user .chat-bubble {
          background: var(--primary-dim);
          color: var(--primary);
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .chat-input {
          font-size: 12px;
        }

        @media (max-width: 900px) {
          .coach-layout-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </div>
  );
}
