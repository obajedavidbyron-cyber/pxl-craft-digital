import React from 'react';
import { Globe2 } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

interface CurrencySwitcherProps {
  compact?: boolean;
  className?: string;
}

export const CurrencySwitcher: React.FC<CurrencySwitcherProps> = ({
  compact = false,
  className = '',
}) => {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {!compact && (
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Globe2 className="w-4 h-4 text-blue-400 shrink-0" />
          <span>
            Active Catalogue:{' '}
            <strong className="text-white">
              {currency === 'KES' ? 'Kenya (KES)' : 'International (USD)'}
            </strong>
          </span>
        </div>
      )}

      <div
        role="group"
        aria-label="Pricing Currency Switcher"
        className="inline-flex items-center p-1 rounded-lg bg-[#0B1120] border border-slate-800"
      >
        <button
          type="button"
          onClick={() => setCurrency('KES')}
          aria-pressed={currency === 'KES'}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            currency === 'KES'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          KES · Kenya
        </button>
        <button
          type="button"
          onClick={() => setCurrency('USD')}
          aria-pressed={currency === 'USD'}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            currency === 'USD'
              ? 'bg-purple-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          USD · International
        </button>
      </div>
    </div>
  );
};
