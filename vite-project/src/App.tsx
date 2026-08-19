import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import QuickMatch from './pages/QuickMatch';
import Matchmaking from './pages/Matchmaking';
import BattleRoom from './pages/BattleRoom';
import CoachPanel from './pages/CoachPanel';
import JudgeResult from './pages/JudgeResult';
import VictoryScreen from './pages/VictoryScreen';
import Leaderboard from './pages/Leaderboard';
import DailyChallenge from './pages/DailyChallenge';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* Public routes (no sidebar) */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/matchmaking" element={<Matchmaking />} />
          <Route path="/battle" element={<BattleRoom />} />
          <Route path="/victory" element={<VictoryScreen />} />

          {/* Protected routes (with sidebar layout) */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/quick-match" element={<QuickMatch />} />
            <Route path="/coach" element={<CoachPanel />} />
            <Route path="/result" element={<JudgeResult />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/daily" element={<DailyChallenge />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
