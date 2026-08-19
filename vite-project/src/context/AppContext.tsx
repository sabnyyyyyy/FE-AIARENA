import React, { createContext, useContext, useState, ReactNode } from 'react';
import { currentUser, notifications as initialNotifications } from '../data/mockData';
import type { User } from '../data/mockData';

interface Notification {
  id: string;
  type: string;
  message: string;
  time: string;
  read: boolean;
}

interface AppContextType {
  user: User;
  notifications: Notification[];
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  markNotificationRead: (id: string) => void;
  unreadCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>(currentUser);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{ user, notifications, sidebarOpen, toggleSidebar, markNotificationRead, unreadCount }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
