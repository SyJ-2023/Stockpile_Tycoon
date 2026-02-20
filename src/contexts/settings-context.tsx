"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SettingsState {
  volume: number;
  notifications: boolean;
}

interface SettingsContextType {
  settings: SettingsState;
  setVolume: (volume: number) => void;
  setNotifications: (enabled: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const INITIAL_SETTINGS: SettingsState = {
  volume: 50,
  notifications: true,
};

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SettingsState>(INITIAL_SETTINGS);

  const setVolume = (volume: number) => {
    setSettings(prev => ({ ...prev, volume }));
    // Here you would also implement the logic to change the actual audio volume
  };

  const setNotifications = (enabled: boolean) => {
    setSettings(prev => ({ ...prev, notifications: enabled }));
    // Here you would handle enabling/disabling push notifications, etc.
  };

  return (
    <SettingsContext.Provider value={{ settings, setVolume, setNotifications }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
