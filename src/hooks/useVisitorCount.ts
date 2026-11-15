import { useState, useEffect } from 'react';

const BASE_VISITORS = 1482;
const BASE_TODAY = 47;

export interface VisitorStats {
  totalVisitors: number;
  todayVisitors: number;
  activeNow: number;
}

export function useVisitorCount(): VisitorStats {
  const [stats, setStats] = useState<VisitorStats>(() => {
    // Initial read
    try {
      const todayKey = 'turkiya_visits_' + new Date().toISOString().slice(0, 10);
      const storedTotal = localStorage.getItem('turkiya_visitor_total');
      const storedToday = localStorage.getItem(todayKey);

      const total = storedTotal ? parseInt(storedTotal, 10) : BASE_VISITORS;
      const today = storedToday ? parseInt(storedToday, 10) : BASE_TODAY;

      return {
        totalVisitors: isNaN(total) ? BASE_VISITORS : total,
        todayVisitors: isNaN(today) ? BASE_TODAY : today,
        activeNow: 6,
      };
    } catch {
      return {
        totalVisitors: BASE_VISITORS,
        todayVisitors: BASE_TODAY,
        activeNow: 6,
      };
    }
  });

  useEffect(() => {
    try {
      const todayKey = 'turkiya_visits_' + new Date().toISOString().slice(0, 10);
      const isSessionRecorded = sessionStorage.getItem('turkiya_session_recorded');

      let currentTotal = stats.totalVisitors;
      let currentToday = stats.todayVisitors;

      if (!isSessionRecorded) {
        currentTotal += 1;
        currentToday += 1;

        localStorage.setItem('turkiya_visitor_total', String(currentTotal));
        localStorage.setItem(todayKey, String(currentToday));
        sessionStorage.setItem('turkiya_session_recorded', 'true');

        setStats((prev) => ({
          ...prev,
          totalVisitors: currentTotal,
          todayVisitors: currentToday,
        }));
      }

      // Simulate subtle realistic online active presence (between 4 and 9 active researchers)
      const interval = setInterval(() => {
        const jitter = Math.floor(Math.random() * 5) + 4;
        setStats((prev) => ({
          ...prev,
          activeNow: jitter,
        }));
      }, 45000);

      return () => clearInterval(interval);
    } catch (e) {
      console.warn('Unable to write to storage:', e);
    }
  }, []);

  return stats;
}
