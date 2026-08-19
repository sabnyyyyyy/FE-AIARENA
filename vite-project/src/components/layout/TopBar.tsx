import React, { useState } from 'react';
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import { Bell, Search, Swords, Settings, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function TopBar() {
  const { user, unreadCount, notifications, markNotificationRead } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems = [
    { label: 'Explore', to: '/' },
    { label: 'Lobby', to: '/dashboard' },
    { label: 'Battles', to: '/quick-match' },
    { label: 'Challenges', to: '/daily' },
    { label: 'Leaderboard', to: '/leaderboard' },
    { label: 'AI Coach', to: '/coach' },
  ];

  return (
    <header className="topbar">
      <div className="topbar-container">
        {/* LOGO */}
        <div className="topbar-logo" onClick={() => navigate('/dashboard')}>
          <div className="topbar-logo-icon">
            <Zap size={14} fill="currentColor" />
          </div>
          <span className="topbar-logo-text">AI Arena</span>
        </div>

        {/* NAVIGATION */}
        <nav className="topbar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `topbar-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="topbar-right">
          {/* Quick Play CTA */}
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/quick-match')}>
            Play Now
          </button>

          {/* Search bar */}
          <div className="topbar-search-box">
            <Search size={13} className="topbar-search-icon" />
            <input type="text" placeholder="Search..." className="topbar-search-input" />
          </div>

          {/* Notifications */}
          <div className="topbar-notif-wrapper">
            <button className="topbar-icon-btn" onClick={() => setShowNotifications(!showNotifications)}>
              <Bell size={14} />
              {unreadCount > 0 && <span className="topbar-notif-badge">{unreadCount}</span>}
            </button>
            {showNotifications && (
              <div className="topbar-notif-panel card">
                <div className="topbar-notif-header">
                  <span className="font-semibold">Notifications</span>
                  <span className="badge badge-primary">{unreadCount} new</span>
                </div>
                <div className="topbar-notif-list">
                  {notifications.map(n => (
                    <div key={n.id} className={`topbar-notif-item ${!n.read ? 'unread' : ''}`} onClick={() => markNotificationRead(n.id)}>
                      <div className="topbar-notif-dot" />
                      <div>
                        <div className="topbar-notif-msg">{n.message}</div>
                        <div className="topbar-notif-time">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Summary */}
          <div className="topbar-user-card" onClick={() => navigate('/profile')}>
            <div className="avatar avatar-sm topbar-user-avatar">
              {user.avatar}
            </div>
            <div className="topbar-user-meta">
              <span className="topbar-user-name">{user.displayName}</span>
              <span className="topbar-user-rating">{user.rating}</span>
            </div>
            <button className="topbar-settings-btn" onClick={(e) => { e.stopPropagation(); navigate('/settings'); }}>
              <Settings size={13} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .topbar {
          height: 56px;
          background: #09090B;
          border-bottom: 1px solid var(--border-base);
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          padding: 0 24px;
        }

        .topbar-container {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .topbar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .topbar-logo-icon {
          width: 24px;
          height: 24px;
          background: var(--text-primary);
          color: var(--bg-base);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .topbar-logo-text {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .topbar-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .topbar-nav-link {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
          padding: 4px 0;
        }

        .topbar-nav-link:hover {
          color: var(--text-primary);
        }

        .topbar-nav-link.active {
          color: var(--text-primary);
          font-weight: 600;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .topbar-search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .topbar-search-icon {
          position: absolute;
          left: 10px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .topbar-search-input {
          background: var(--bg-input);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          padding: 5px 8px 5px 28px;
          font-size: 12px;
          color: var(--text-primary);
          outline: none;
          width: 140px;
          transition: all var(--transition-base);
        }

        .topbar-search-input:focus {
          width: 180px;
          border-color: var(--border-strong);
        }

        .topbar-icon-btn {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-input);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          cursor: pointer;
          position: relative;
        }

        .topbar-icon-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-strong);
        }

        .topbar-notif-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 12px;
          height: 12px;
          background: var(--error);
          border-radius: 50%;
          font-size: 8px;
          font-weight: 700;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .topbar-notif-panel {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          width: 300px;
          padding: 0;
          z-index: 100;
        }

        .topbar-notif-header {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-base);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
        }

        .topbar-notif-list {
          max-height: 240px;
          overflow-y: auto;
        }

        .topbar-notif-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px 16px;
          cursor: pointer;
          border-bottom: 1px solid var(--border-subtle);
        }

        .topbar-notif-item:hover {
          background: var(--border-subtle);
        }

        .topbar-notif-item.unread {
          background: rgba(255, 255, 255, 0.01);
        }

        .topbar-notif-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--primary);
          flex-shrink: 0;
          margin-top: 6px;
        }

        .topbar-notif-item:not(.unread) .topbar-notif-dot {
          background: transparent;
        }

        .topbar-notif-msg {
          font-size: 12px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .topbar-notif-time {
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .topbar-user-card {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-input);
          border: 1px solid var(--border-base);
          border-radius: var(--radius-sm);
          padding: 4px 8px;
          cursor: pointer;
          transition: border-color var(--transition-base);
        }

        .topbar-user-card:hover {
          border-color: var(--border-strong);
        }

        .topbar-user-avatar {
          width: 20px;
          height: 20px;
          border-radius: 2px;
        }

        .topbar-user-meta {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .topbar-user-name {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .topbar-user-rating {
          font-size: 9px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .topbar-settings-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color var(--transition-fast);
        }

        .topbar-settings-btn:hover {
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .topbar-nav, .topbar-search-box {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
