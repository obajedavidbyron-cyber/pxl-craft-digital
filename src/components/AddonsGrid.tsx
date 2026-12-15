import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { ADDON_SERVICES } from '../config/pricingCatalogue';
import { useCurrency } from '../context/CurrencyContext';

export const AddonsGrid: React.FC = () => {
  const { currency } = useCurrency();

  return (
    <div className="text-left space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            Modular Enhancements
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
            Additional Services & Add-ons
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Optional integrations, optimizations, and technical additions priced with transparent starting baselines ("From" indicates scope-dependent variable pricing).
          </p>
        </div>
        <span className="text-xs font-mono text-slate-400 shrink-0">
          Active Currency: <strong className="text-white">{currency}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADDON_SERVICES.map((addon) => {
          const displayed = currency === 'KES' ? addon.kesDisplay : addon.usdDisplay;
          return (
            <div
              key={addon.id}
              className="p-5 rounded-2xl bg-[#0D1322] border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-white leading-snug">{addon.name}</h3>
                  <span className="text-xs font-mono tabular-nums font-bold text-blue-400 whitespace-nowrap shrink-0">
                    {displayed}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {addon.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Variable scope add-on</span>
                <Link
                  to={`/quote?currency=${currency}&estimate=${encodeURIComponent(
                    `${addon.name} (${displayed})`
                  )}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-blue-400 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Quote</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
