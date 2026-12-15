import React, { createContext, useContext, useEffect, useState } from 'react';
import { CurrencyCode, PackagePrice } from '../types';

export interface ActivePackageSelection {
  service: string;
  packageName: string;
  priceDisplay: string;
  currency: CurrencyCode;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatPackagePrice: (price: PackagePrice) => string;
  activeSelection: ActivePackageSelection | null;
  setActiveSelection: (selection: ActivePackageSelection | null) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

const STORAGE_KEY = 'pixelcraft_active_currency';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'KES' || saved === 'USD') return saved;
    } catch {
      // ignore storage errors
    }
    return 'KES';
  });

  const [activeSelection, setActiveSelection] = useState<ActivePackageSelection | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
  };

  const toggleCurrency = () => {
    setCurrencyState((prev) => (prev === 'KES' ? 'USD' : 'KES'));
  };

  const formatPackagePrice = (price: PackagePrice) => {
    return currency === 'KES' ? price.kes.display : price.usd.display;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        formatPackagePrice,
        activeSelection,
        setActiveSelection,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
};
