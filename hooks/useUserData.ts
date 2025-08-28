import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { Mission } from '../types';
import { MISSIONS } from '../constants';

interface UserDataContextType {
  completedMissions: Set<string>;
  points: number;
  spinsAvailable: number;
  checkInHistory: Date[];
  weeklyCheckInCount: number; // Exposed state for UI components to show progress
  completeMission: (mission: Mission) => void;
  recordCheckIn: () => void;
  addPoints: (amount: number) => void;
  useSpin: () => void;
}

const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

// Helper to get the start of the current week (assuming Sunday is the first day)
const getStartOfWeek = (date: Date): Date => {
  const dt = new Date(date);
  const day = dt.getDay(); // 0 (Sun) to 6 (Sat)
  const diff = dt.getDate() - day;
  const targetDate = new Date(dt.setDate(diff));
  targetDate.setHours(0, 0, 0, 0);
  return targetDate;
};


export const UserDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [completedMissions, setCompletedMissions] = useState<Set<string>>(new Set());
  const [points, setPoints] = useState<number>(0);
  const [spinsAvailable, setSpinsAvailable] = useState<number>(1);
  const [checkInHistory, setCheckInHistory] = useState<Date[]>([]);
  const [weeklyCheckInCount, setWeeklyCheckInCount] = useState<number>(0);

  // This effect tracks the weekly check-in count.
  // It runs automatically whenever the check-in history changes, ensuring the
  // weeklyCheckInCount state is always synchronized with the user's activity.
  useEffect(() => {
    const now = new Date();
    const startOfWeek = getStartOfWeek(now);
    // Filter history to count only check-ins from the current week
    const count = checkInHistory.filter(d => new Date(d).getTime() >= startOfWeek.getTime()).length;
    setWeeklyCheckInCount(count);
  }, [checkInHistory]);

  const completeMission = (mission: Mission) => {
    if (completedMissions.has(mission.id)) return;
    setCompletedMissions(prev => new Set(prev).add(mission.id));
    setPoints(prev => prev + mission.points);
  };

  const recordCheckIn = () => {
    const now = new Date();
    const newHistory = [...checkInHistory, now];
    // Updating history triggers the useEffect above to recalculate the weekly count
    setCheckInHistory(newHistory);

    // Complete the first check-in mission if not already done
    const firstCheckInMission = MISSIONS.find(m => m.id === 'missao_checkin');
    if (firstCheckInMission && !completedMissions.has(firstCheckInMission.id)) {
        completeMission(firstCheckInMission);
    }

    // This logic ensures the 'Fiel como um Cangaçeiro' mission's progress is correctly handled.
    // It checks for completion immediately after a new check-in.
    const weeklyMission = MISSIONS.find(m => m.id === 'missao_frequencia_semanal');
    if (weeklyMission && !completedMissions.has(weeklyMission.id)) {
        const startOfWeek = getStartOfWeek(now);
        const checkinsThisWeek = newHistory.filter(d => new Date(d).getTime() >= startOfWeek.getTime());
        
        if (checkinsThisWeek.length >= 3) {
            completeMission(weeklyMission);
        }
    }
  };
  
  const addPoints = (amount: number) => {
    setPoints(prev => prev + amount);
  };

  const useSpin = () => {
    setSpinsAvailable(prev => Math.max(0, prev - 1));
  };

  const value = { completedMissions, points, spinsAvailable, checkInHistory, weeklyCheckInCount, completeMission, recordCheckIn, addPoints, useSpin };

  return React.createElement(UserDataContext.Provider, { value: value }, children);
};

export const useUserData = (): UserDataContextType => {
  const context = useContext(UserDataContext);
  if (context === undefined) {
    throw new Error('useUserData must be used within a UserDataProvider');
  }
  return context;
};