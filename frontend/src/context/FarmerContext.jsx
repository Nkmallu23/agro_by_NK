import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const FarmerContext = createContext();

const STORAGE_KEY = 'agroguide-farmer';

const defaultFarmer = {
  name: '',
  village: '',
  district: '',
  language: 'kn',
  crops: [],
  id: null,
};

function loadFarmer() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultFarmer, ...JSON.parse(stored) };
    }
  } catch {
    // ignore parse errors
  }
  return defaultFarmer;
}

export function FarmerProvider({ children }) {
  const [farmer, setFarmer] = useState(loadFarmer);

  const updateFarmer = useCallback((updates) => {
    setFarmer((prev) => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // localStorage unavailable
      }
      return updated;
    });
  }, []);

  const isProfileComplete = useMemo(
    () => !!(farmer.name && farmer.village && farmer.district),
    [farmer.name, farmer.village, farmer.district]
  );

  const value = useMemo(
    () => ({ farmer, updateFarmer, isProfileComplete }),
    [farmer, updateFarmer, isProfileComplete]
  );

  return (
    <FarmerContext.Provider value={value}>
      {children}
    </FarmerContext.Provider>
  );
}

export function useFarmer() {
  const context = useContext(FarmerContext);
  if (!context) {
    throw new Error('useFarmer must be used within a FarmerProvider');
  }
  return context;
}

export default FarmerContext;
