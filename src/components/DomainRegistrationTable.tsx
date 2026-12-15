import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { DOMAIN_PRICING } from '../config/pricingCatalogue';
import { useCurrency } from '../context/CurrencyContext';

export const DomainRegistrationTable: React.FC = () => {
  const { currency } = useCurrency();

  return (
    <div className="rounded-2xl bg-[#0D1322] border border-slate-800 overflow-hidden text-left">
      <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-[#090D18]">
        <div>
          <h3 className="text-base font-bold text-white">Indicative Annual Domain Pricing</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Active Catalogue: {currency === 'KES' ? 'Kenya (KES)' : 'International (USD)'}
          </p>
        </div>
        <Link
          to={`/quote?category=domains&currency=${currency}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
        >
          <span>Register or Transfer Domain</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-[#0B101D]">
              <th className="py-3 px-6 font-semibold">Extension</th>
              <th className="py-3 px-6 font-semibold">Indicative Annual Rate ({currency})</th>
              <th className="py-3 px-6 font-semibold">Registration Notes</th>
              <th className="py-3 px-6 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-xs">
            {DOMAIN_PRICING.map((dom) => (
              <tr key={dom.id} className="hover:bg-slate-900/40 transition-colors">
                <td className="py-3.5 px-6 font-mono font-bold text-white">{dom.extension}</td>
                <td className="py-3.5 px-6 font-mono tabular-nums font-semibold text-blue-400">
                  {currency === 'KES' ? dom.kesDisplay : dom.usdDisplay}
                </td>
                <td className="py-3.5 px-6 text-slate-400">{dom.notes}</td>
                <td className="py-3.5 px-6 text-right">
                  <Link
                    to={`/quote?category=domains&currency=${currency}`}
                    className="text-xs font-semibold text-slate-200 hover:text-blue-400"
                  >
                    Inquire
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3.5 bg-[#090D18] border-t border-slate-800 flex items-start gap-2.5 text-[11px] text-slate-400">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <span>
          Registration and renewal fees may vary depending on the domain registrar, extension tier, and currency fluctuations. Clients retain full domain ownership.
        </span>
      </div>
    </div>
  );
};
