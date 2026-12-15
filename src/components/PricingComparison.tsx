import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { PricingPackage } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface PricingComparisonProps {
  packages: PricingPackage[];
  title?: string;
}

export const PricingComparison: React.FC<PricingComparisonProps> = ({
  packages,
  title = 'Side-by-Side Package Comparison',
}) => {
  const { currency, formatPackagePrice } = useCurrency();

  if (!packages || packages.length === 0) return null;

  return (
    <div className="rounded-2xl bg-[#0D1322] border border-slate-800 overflow-hidden text-left">
      <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-[#090D18]">
        <h3 className="text-sm font-bold text-white">{title}</h3>
        <span className="text-xs font-mono text-slate-400">
          Currency: {currency} · Starting prices
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-[#0B101D]">
              <th className="py-3.5 px-5 font-semibold w-[18%]">Package Name</th>
              <th className="py-3.5 px-4 font-semibold w-[14%]">Price ({currency})</th>
              <th className="py-3.5 px-4 font-semibold w-[22%]">Core Deliverables</th>
              <th className="py-3.5 px-4 font-semibold w-[15%]">Pages / Limits</th>
              <th className="py-3.5 px-4 font-semibold w-[14%]">Support Level</th>
              <th className="py-3.5 px-4 font-semibold w-[17%]">Ideal Customer</th>
              <th className="py-3.5 px-5 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-xs">
            {packages.map((pkg) => {
              const displayPrice = formatPackagePrice(pkg.price);
              const quoteUrl = `/quote?category=${encodeURIComponent(
                pkg.categoryId
              )}&package=${encodeURIComponent(pkg.id)}&price=${encodeURIComponent(
                displayPrice
              )}&currency=${currency}`;

              return (
                <tr
                  key={pkg.id}
                  className="hover:bg-slate-900/50 transition-colors align-top"
                >
                  <td className="py-4 px-5">
                    <div className="font-bold text-white">{pkg.name}</div>
                    {pkg.badge && (
                      <span className="inline-block mt-1 text-[10px] font-semibold text-blue-400">
                        {pkg.badge}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 font-mono tabular-nums font-bold text-white whitespace-nowrap">
                    {displayPrice}
                  </td>
                  <td className="py-4 px-4 text-slate-300">
                    <ul className="space-y-1">
                      {pkg.features.slice(0, 4).map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-blue-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      {pkg.features.length > 4 && (
                        <li className="text-[11px] text-slate-500 pl-4">
                          +{pkg.features.length - 4} more deliverables
                        </li>
                      )}
                    </ul>
                  </td>
                  <td className="py-4 px-4 text-slate-300">{pkg.pageOrServiceLimit}</td>
                  <td className="py-4 px-4 text-slate-300">{pkg.supportLevel}</td>
                  <td className="py-4 px-4 text-slate-400">{pkg.idealCustomer}</td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <Link
                      to={quoteUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                    >
                      <span>Select</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
