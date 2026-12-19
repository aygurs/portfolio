import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';

const preferenceKey = 'aydev-motion';
const motionQuery = '(prefers-reduced-motion: no-preference)';

type MotionSettings = {
  motionEnabled: boolean;
  toggleMotion: () => void;
};

const MotionContext = createContext<MotionSettings | null>(null);

function readPreference(): boolean | null {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === 'on') return true;
    if (saved === 'off') return false;
  } catch {
    // The toggle still works when storage is unavailable.
  }
  return null;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState(readPreference);
  const [systemAllowsMotion, setSystemAllowsMotion] = useState(
    () => window.matchMedia(motionQuery).matches,
  );
  const motionEnabled = preference ?? systemAllowsMotion;

  useEffect(() => {
    const media = window.matchMedia(motionQuery);
    const updatePreference = () => setSystemAllowsMotion(media.matches);
    updatePreference();
    media.addEventListener('change', updatePreference);
    return () => media.removeEventListener('change', updatePreference);
  }, []);

  // CSS and JavaScript use the same preference.
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [motionEnabled]);

  function toggleMotion() {
    const next = !motionEnabled;
    setPreference(next);
    try {
      localStorage.setItem(preferenceKey, next ? 'on' : 'off');
    } catch {
      // The choice is still available for the current visit.
    }
  }

  return (
    <MotionContext.Provider value={{ motionEnabled, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  const settings = useContext(MotionContext);
  if (!settings) throw new Error('useMotion must be used inside MotionProvider');
  return settings;
}
