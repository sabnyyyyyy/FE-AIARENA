import React from 'react';
import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';

export default function Layout() {
  return (
    <div className="layout">
      <TopBar />
      <main className="layout-content">
        <Outlet />
      </main>
      <style>{`
        .layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background: #09090B;
        }

        .layout-content {
          flex: 1;
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 32px;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        @media (max-width: 768px) {
          .layout-content {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}
