import React, { useState } from 'react';
import { User, Bell, Palette, Shield, Volume2, Save, Trash2, LogOut, ChevronRight } from 'lucide-react';
import { currentUser } from '../data/mockData';

interface ToggleProps { value: boolean; onChange: () => void; }
function Toggle({ value, onChange }: ToggleProps) {
  return (
    <button className="settings-toggle" onClick={onChange} style={{ background: value ? 'var(--primary)' : 'var(--border-strong)' }}>
      <div className="settings-toggle-knob" style={{ transform: value ? 'translateX(18px)' : 'translateX(2px)' }} />
    </button>
  );
}

type SettingsTab = 'profile' | 'notifications' | 'appearance' | 'privacy' | 'audio';

const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'privacy', label: 'Privacy', icon: Shield },
  { id: 'audio', label: 'Audio & SFX', icon: Volume2 },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [settings, setSettings] = useState({
    displayName: currentUser.displayName, username: currentUser.username, email: 'nexus@aiarena.gg', bio: currentUser.bio,
    battleInvites: true, results: true, dailyChallenges: true, sound: true,
    theme: 'dark' as 'dark' | 'light' | 'system', language: 'en', reduceMotion: false, compactMode: false,
    showProfile: true, showRating: true, showBattleHistory: true, allowChallenges: true,
    masterVolume: 80, sfxVolume: 70, musicVolume: 50, battleSounds: true, victorySounds: true,
  });

  const update = <K extends keyof typeof settings>(key: K, val: typeof settings[K]) =>
    setSettings(prev => ({ ...prev, [key]: val }));

  return (
    <div className="set-wrapper animate-fadeIn">
      {/* Header */}
      <div className="set-header mb-8">
        <h1 className="text-3xl font-bold tracking-wide">Settings</h1>
        <p className="text-sm text-muted mt-1">Configure profile details and client behaviors.</p>
      </div>

      <div className="set-grid-layout">
        {/* Navigation Sidebar (Flat menu items, borderless) */}
        <div className="set-navigation">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`set-nav-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={14} className="nav-icon" />
              <span>{label}</span>
              <ChevronRight size={12} className="nav-arrow" />
            </button>
          ))}
          <div className="set-nav-divider" />
          <button className="set-nav-btn danger"><LogOut size={14} /><span>Log Out</span></button>
          <button className="set-nav-btn danger"><Trash2 size={14} /><span>Delete Account</span></button>
        </div>

        {/* Configurations Panel */}
        <div className="set-panel">
          {activeTab === 'profile' && (
            <div className="set-section">
              <h2 className="set-section-title">Profile Settings</h2>
              <div className="set-form mt-6">
                <div className="set-field">
                  <label className="set-label">Display Name</label>
                  <input className="input" value={settings.displayName} onChange={e => update('displayName', e.target.value)} />
                </div>
                <div className="set-field">
                  <label className="set-label">Username</label>
                  <input className="input" value={settings.username} onChange={e => update('username', e.target.value)} />
                </div>
                <div className="set-field">
                  <label className="set-label">Email Address</label>
                  <input className="input" type="email" value={settings.email} onChange={e => update('email', e.target.value)} />
                </div>
                <div className="set-field">
                  <label className="set-label">Biography</label>
                  <textarea className="input" rows={4} value={settings.bio} onChange={e => update('bio', e.target.value)} style={{ resize: 'none', lineHeight: '1.6' }} />
                </div>
                <div className="set-field">
                  <label className="set-label">Avatar</label>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="avatar avatar-lg">{currentUser.avatar}</div>
                    <button className="btn btn-outline btn-sm">Change Image</button>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button className="btn btn-primary"><Save size={13} /> Save changes</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="set-section">
              <h2 className="set-section-title">Notifications</h2>
              <div className="set-toggles mt-6">
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Battle Invites</div>
                    <div className="toggle-desc text-muted">Receive challenge invites from other creators</div>
                  </div>
                  <Toggle value={settings.battleInvites} onChange={() => update('battleInvites', !settings.battleInvites)} />
                </div>
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Match Results</div>
                    <div className="toggle-desc text-muted">Receive notifications when judge score verdicts publish</div>
                  </div>
                  <Toggle value={settings.results} onChange={() => update('results', !settings.results)} />
                </div>
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Daily Events</div>
                    <div className="toggle-desc text-muted">Remind me of dailySonnet refresh timings</div>
                  </div>
                  <Toggle value={settings.dailyChallenges} onChange={() => update('dailyChallenges', !settings.dailyChallenges)} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="set-section">
              <h2 className="set-section-title">Appearance</h2>
              <div className="set-form mt-6">
                <div className="set-field">
                  <label className="set-label">Theme Mode</label>
                  <div className="theme-toggle-grid mt-2">
                    {['dark', 'light'].map(t => (
                      <button
                        key={t}
                        className={`btn btn-outline btn-sm ${settings.theme === t ? 'active' : ''}`}
                        onClick={() => update('theme', t as 'dark' | 'light')}
                        style={settings.theme === t ? { background: 'var(--bg-surface)', borderColor: 'var(--border-strong)' } : {}}
                      >
                        {t.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="set-field mt-6">
                  <label className="set-label">Client Language</label>
                  <select className="input mt-2" value={settings.language} onChange={e => update('language', e.target.value)} style={{ maxWidth: '200px' }}>
                    <option value="en">English (US)</option>
                    <option value="ja">日本語</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>
                <div className="set-toggles mt-8">
                  <div className="set-toggle-row">
                    <div>
                      <div className="toggle-title">Reduce Motion</div>
                      <div className="toggle-desc text-muted">Deactivate page and transition overlays</div>
                    </div>
                    <Toggle value={settings.reduceMotion} onChange={() => update('reduceMotion', !settings.reduceMotion)} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="set-section">
              <h2 className="set-section-title">Privacy Parameters</h2>
              <div className="set-toggles mt-6">
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Public Gamer Profile</div>
                    <div className="toggle-desc text-muted">Allow non-friends to see profile details & ranks</div>
                  </div>
                  <Toggle value={settings.showProfile} onChange={() => update('showProfile', !settings.showProfile)} />
                </div>
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Show Rating standings</div>
                    <div className="toggle-desc text-muted">Publish Elo rating scores on leaderboard standings</div>
                  </div>
                  <Toggle value={settings.showRating} onChange={() => update('showRating', !settings.showRating)} />
                </div>
                <div className="set-toggle-row">
                  <div>
                    <div className="toggle-title">Allow challenges</div>
                    <div className="toggle-desc text-muted">Allow direct game matchmaking invites</div>
                  </div>
                  <Toggle value={settings.allowChallenges} onChange={() => update('allowChallenges', !settings.allowChallenges)} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="set-section">
              <h2 className="set-section-title">Audio & Sound FX</h2>
              <div className="set-form mt-6">
                <div className="set-field">
                  <label className="set-label">Master Volume — {settings.masterVolume}%</label>
                  <input type="range" min={0} max={100} value={settings.masterVolume} onChange={e => update('masterVolume', Number(e.target.value))} className="set-slider" />
                </div>
                <div className="set-field">
                  <label className="set-label">Sound Effects volume — {settings.sfxVolume}%</label>
                  <input type="range" min={0} max={100} value={settings.sfxVolume} onChange={e => update('sfxVolume', Number(e.target.value))} className="set-slider" />
                </div>
                <div className="set-toggles mt-8">
                  <div className="set-toggle-row">
                    <div>
                      <div className="toggle-title">Battle Sound effects</div>
                      <div className="toggle-desc text-muted">Activate feedback indicators during battle generation</div>
                    </div>
                    <Toggle value={settings.battleSounds} onChange={() => update('battleSounds', !settings.battleSounds)} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .set-wrapper {
          display: flex;
          flex-direction: column;
        }

        .set-grid-layout {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 48px;
        }

        .set-navigation {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .set-nav-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 13px;
          border-radius: var(--radius-sm);
          text-align: left;
          width: 100%;
          transition: all var(--transition-fast);
        }

        .set-nav-btn:hover {
          background: var(--bg-surface);
          color: var(--text-primary);
        }

        .set-nav-btn.active {
          background: var(--bg-surface);
          color: var(--text-primary);
          font-weight: 600;
        }

        .set-nav-btn.danger {
          color: var(--error);
        }
        .set-nav-btn.danger:hover {
          background: var(--error-dim);
        }

        .nav-arrow {
          margin-left: auto;
          opacity: 0;
        }
        .set-nav-btn:hover .nav-arrow, .set-nav-btn.active .nav-arrow {
          opacity: 1;
        }

        .set-nav-divider {
          height: 1px;
          background: var(--border-base);
          margin: 12px 0;
        }

        .set-panel {
          border-left: 1px solid var(--border-base);
          padding-left: 48px;
        }

        .set-section-title {
          font-size: 16px;
          font-weight: 700;
          border-bottom: 1px solid var(--border-base);
          padding-bottom: 12px;
        }

        .set-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .set-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .set-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .set-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-dim);
        }

        .toggle-title {
          font-size: 13px;
          font-weight: 600;
        }

        .toggle-desc {
          font-size: 11px;
          margin-top: 2px;
        }

        .settings-toggle {
          width: 36px;
          height: 20px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          position: relative;
          transition: background var(--transition-base);
        }

        .settings-toggle-knob {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--bg-base);
          position: absolute;
          top: 2px;
          transition: transform var(--transition-base);
        }

        .set-slider {
          width: 100%;
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          background: var(--border-base);
          outline: none;
          border-radius: var(--radius-full);
          margin-top: 6px;
        }

        .set-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--text-primary);
          cursor: pointer;
          border: 1px solid var(--border-strong);
        }

        @media (max-width: 900px) {
          .set-grid-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .set-panel {
            border-left: none;
            padding-left: 0;
          }
          .set-navigation {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 8px;
          }
          .set-nav-btn {
            width: auto;
            flex-shrink: 0;
          }
          .set-nav-btn span, .nav-arrow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
