import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';

type Tab = 'login' | 'register';

export default function Auth() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', username: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (tab === 'register' && form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setForm({ email: '', password: '', username: '', confirmPassword: '' });
    setLoading(false);
    navigate('/dashboard');
  };

  const handleSocial = async (provider: string) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page animate-fadeIn">
      {/* Editorial Left Side - Brand and abstract SVG */}
      <div className="auth-left">
        <div className="auth-logo" onClick={() => navigate('/')}>
          <div className="auth-logo-icon">
            <Zap size={12} fill="currentColor" />
          </div>
          <span className="auth-logo-text">AI Arena</span>
        </div>

        <div className="auth-brand-content">
          <span className="auth-tag font-mono">Arena Entrance</span>
          <h1 className="auth-heading mt-3">
            Where creativity <br />
            becomes <span className="accent-text">competition</span>.
          </h1>
          <p className="auth-subtext text-secondary mt-4">
            Sign in to access your gamer profile, join active match queues, and climb the global creator standings.
          </p>
        </div>

        <div className="auth-footer text-xs text-muted font-mono">
          © 2026 AI Arena. All rights reserved.
        </div>
      </div>

      {/* Editorial Right Side - Clean Form */}
      <div className="auth-right">
        <div className="auth-form-container">
          {/* Tabs */}
          <div className="auth-tabs mb-8">
            <button
              className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
              onClick={() => { setTab('login'); setError(''); }}
            >
              Sign In
            </button>
            <button
              className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
              onClick={() => { setTab('register'); setError(''); }}
            >
              Register Account
            </button>
          </div>

          {/* Social Logins */}
          <div className="auth-social">
            <button className="btn btn-outline w-full justify-center" onClick={() => handleSocial('google')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.555 0-6.445-2.89-6.445-6.445s2.89-6.445 6.445-6.445c1.614 0 3.09.594 4.225 1.574l3.056-3.056C19.09 2.23 15.846 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.895 0 10.985-4.237 10.985-11.24 0-.687-.06-1.353-.172-1.955H12.24z"/>
              </svg>
              Google
            </button>
            <button className="btn btn-outline w-full justify-center" onClick={() => handleSocial('github')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              GitHub
            </button>
          </div>

          <div className="auth-divider my-6">
            <div className="auth-divider-line" />
            <span className="text-xs text-muted font-mono">or</span>
            <div className="auth-divider-line" />
          </div>

          {/* Form fields */}
          <form onSubmit={handleSubmit} className="auth-form flex flex-col gap-4">
            {tab === 'register' && (
              <div className="auth-field flex flex-col gap-1.5">
                <label className="auth-label">Username</label>
                <div className="auth-input-wrapper">
                  <User size={13} className="auth-input-icon" />
                  <input
                    type="text"
                    className="input auth-input"
                    placeholder="QuantumWarrior"
                    value={form.username}
                    onChange={e => setForm({ ...form, username: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-field flex flex-col gap-1.5">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrapper">
                <Mail size={13} className="auth-input-icon" />
                <input
                  type="email"
                  className="input auth-input"
                  placeholder="warrior@aiarena.gg"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="auth-field flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="auth-label">Password</label>
                {tab === 'login' && <a href="#" className="auth-forgot">Forgot?</a>}
              </div>
              <div className="auth-input-wrapper">
                <Lock size={13} className="auth-input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="input auth-input"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div className="auth-field flex flex-col gap-1.5">
                <label className="auth-label">Confirm Password</label>
                <div className="auth-input-wrapper">
                  <Lock size={13} className="auth-input-icon" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    className="input auth-input"
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="auth-error font-mono text-xs text-error mt-2">
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
              {loading ? (
                <div className="spinner" style={{ width: '16px', height: '16px' }} />
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight size={13} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          background: #09090B;
        }

        /* Left Side */
        .auth-left {
          padding: 48px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-right: 1px solid var(--border-base);
          position: relative;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .auth-logo-icon {
          width: 24px;
          height: 24px;
          background: var(--text-primary);
          color: var(--bg-base);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-logo-text {
          font-size: 13px;
          font-weight: 700;
        }

        .auth-brand-content {
          max-width: 440px;
          margin: auto 0;
        }

        .auth-tag {
          font-size: 11px;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .auth-heading {
          font-size: 32px;
          font-weight: 800;
          line-height: 1.2;
        }

        .accent-text {
          color: var(--primary);
        }

        .auth-subtext {
          font-size: 14px;
          line-height: 1.6;
        }

        /* Right Side Form */
        .auth-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
        }

        .auth-form-container {
          width: 100%;
          max-width: 320px;
        }

        .auth-tabs {
          display: flex;
          gap: 16px;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 8px;
        }

        .auth-tab {
          background: transparent;
          border: none;
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px 0;
          position: relative;
        }

        .auth-tab:hover {
          color: var(--text-primary);
        }

        .auth-tab.active {
          color: var(--text-primary);
          font-weight: 600;
        }

        .auth-tab.active::after {
          content: '';
          position: absolute;
          bottom: -9px;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--text-primary);
        }

        .auth-social {
          display: flex;
          gap: 12px;
        }

        .auth-divider {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .auth-divider-line {
          flex: 1;
          height: 1px;
          background: var(--border-base);
        }

        .auth-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .auth-forgot {
          font-size: 11px;
          color: var(--text-muted);
        }
        .auth-forgot:hover {
          color: var(--text-primary);
        }

        .auth-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .auth-input-icon {
          position: absolute;
          left: 10px;
          color: var(--text-muted);
        }

        .auth-input {
          padding-left: 30px !important;
        }

        .auth-eye-btn {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          padding: 4px;
        }

        @media (max-width: 768px) {
          .auth-page {
            grid-template-columns: 1fr;
          }
          .auth-left {
            border-right: none;
            border-bottom: 1px solid var(--border-base);
            padding: 32px 24px;
            min-height: auto;
          }
          .auth-brand-content {
            margin: 40px 0;
          }
          .auth-right {
            padding: 40px 24px;
          }
        }
      `}</style>
    </div>
  );
}
