import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Swords, Trophy, Target, User, Brain, Settings, Zap, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/quick-match', icon: Swords, label: 'Quick Match' },
  { to: '/daily', icon: Target, label: 'Daily Challenge' },
  { to: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { to: '/coach', icon: Brain, label: 'AI Coach' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { user, sidebarOpen, toggleSidebar } = useApp();
  const navigate = useNavigate();
  const xpPct = (user.xp / user.xpToNext) * 100;

  return (
    <>
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <div className="sidebar-logo" onClick={() => navigate('/')}>
          <div className="sidebar-logo-icon"><Zap size={20} fill="currentColor" /></div>
          {sidebarOpen && <span className="sidebar-logo-text">AI ARENA</span>}
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={20} />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="sidebar-battle-cta" onClick={() => navigate('/quick-match')}>
            <div className="sidebar-battle-cta-inner"><Swords size={16} /><span>Enter Battle</span></div>
          </div>
        )}
        <div className="sidebar-user" onClick={() => navigate('/profile')}>
          <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}>{user.avatar}</div>
          {sidebarOpen && (
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.username}</div>
              <div className="sidebar-user-rank"><Crown size={10} />{user.rank}</div>
              <div className="sidebar-user-xp">
                <div className="sidebar-user-xp-bar"><div className="sidebar-user-xp-fill" style={{ width: `${xpPct}%` }} /></div>
                <span>Lv.{user.level}</span>
              </div>
            </div>
          )}
        </div>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </aside>
      <style>{`
        .sidebar-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 39; display: none; }
        .sidebar { position: fixed; left: 0; top: 0; bottom: 0; z-index: 40; display: flex; flex-direction: column; background: rgba(10,10,20,0.98); backdrop-filter: blur(24px); border-right: 1px solid rgba(255,255,255,0.06); transition: width 0.3s cubic-bezier(0.4,0,0.2,1); overflow: hidden; }
        .sidebar-open { width: 240px; }
        .sidebar-closed { width: 64px; }
        .sidebar-logo { display: flex; align-items: center; gap: 12px; padding: 20px 16px; cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.06); min-height: 64px; flex-shrink: 0; }
        .sidebar-logo-icon { width: 32px; height: 32px; background: linear-gradient(135deg, #7C3AED, #06B6D4); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; flex-shrink: 0; box-shadow: 0 0 16px rgba(124,58,237,0.4); }
        .sidebar-logo-text { font-family: 'Orbitron', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 0.1em; background: linear-gradient(135deg, #A855F7, #22D3EE); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; white-space: nowrap; }
        .sidebar-nav { flex: 1; padding: 16px 8px; display: flex; flex-direction: column; gap: 2px; overflow-y: auto; overflow-x: hidden; }
        .sidebar-nav-item { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px; color: #64748B; font-size: 14px; font-weight: 500; text-decoration: none; transition: all 0.2s ease; white-space: nowrap; position: relative; }
        .sidebar-nav-item:hover { background: rgba(255,255,255,0.06); color: #F8FAFC; }
        .sidebar-nav-item.active { background: rgba(124,58,237,0.15); color: #A855F7; border: 1px solid rgba(124,58,237,0.2); }
        .sidebar-nav-item.active::before { content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: 3px; height: 60%; background: linear-gradient(180deg, #7C3AED, #06B6D4); border-radius: 0 2px 2px 0; }
        .sidebar-battle-cta { margin: 8px; cursor: pointer; }
        .sidebar-battle-cta-inner { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; background: linear-gradient(135deg, #7C3AED, #A855F7); border-radius: 10px; color: white; font-size: 13px; font-weight: 700; letter-spacing: 0.05em; transition: all 0.2s ease; box-shadow: 0 4px 16px rgba(124,58,237,0.3); }
        .sidebar-battle-cta-inner:hover { box-shadow: 0 8px 24px rgba(124,58,237,0.5); transform: translateY(-1px); }
        .sidebar-user { display: flex; align-items: center; gap: 10px; padding: 12px; border-top: 1px solid rgba(255,255,255,0.06); cursor: pointer; transition: background 0.2s ease; flex-shrink: 0; }
        .sidebar-user:hover { background: rgba(255,255,255,0.04); }
        .sidebar-user-info { flex: 1; min-width: 0; overflow: hidden; }
        .sidebar-user-name { font-size: 13px; font-weight: 600; color: #F8FAFC; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sidebar-user-rank { display: flex; align-items: center; gap: 4px; font-size: 11px; color: #A855F7; font-weight: 500; margin-top: 2px; }
        .sidebar-user-xp { display: flex; align-items: center; gap: 6px; margin-top: 6px; }
        .sidebar-user-xp-bar { flex: 1; height: 3px; background: rgba(255,255,255,0.1); border-radius: 9999px; overflow: hidden; }
        .sidebar-user-xp-fill { height: 100%; background: linear-gradient(90deg, #7C3AED, #06B6D4); border-radius: 9999px; transition: width 0.6s ease; }
        .sidebar-user-xp span { font-size: 10px; color: #64748B; white-space: nowrap; }
        .sidebar-toggle { position: absolute; right: -12px; top: 50%; transform: translateY(-50%); width: 24px; height: 24px; background: rgba(20,20,40,0.98); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748B; transition: all 0.2s ease; z-index: 1; }
        .sidebar-toggle:hover { color: #F8FAFC; border-color: rgba(124,58,237,0.4); }
        @media (max-width: 768px) {
          .sidebar { width: 240px !important; transform: translateX(${sidebarOpen ? '0' : '-100%'}); }
          .sidebar-overlay { display: ${sidebarOpen ? 'block' : 'none'}; }
        }
      `}</style>
    </>
  );
}
