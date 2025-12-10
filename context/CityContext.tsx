import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

type CityContextValue = {
  city: string;
  setCity: (city: string) => void;
};

const CityContext = createContext<CityContextValue | undefined>(undefined);

export function CityProvider({ children }: PropsWithChildren) {
  const [city, setCity] = useState('New York');

  const value = useMemo(() => ({ city, setCity }), [city]);

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity() {
  const ctx = useContext(CityContext);
  if (!ctx) {
    throw new Error('useCity must be used inside CityProvider');
  }
  return ctx;
}
