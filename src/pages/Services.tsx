import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import {
  SERVICE_CATEGORIES_META,
  getPackagesByCategory,
  DOMAIN_PRICING,
} from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { CurrencySwitcher } from '../components/CurrencySwitcher';
import { AddonsGrid } from '../components/AddonsGrid';
import { useCurrency } from '../context/CurrencyContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const Services: React.FC = () => {
  const { currency } = useCurrency();

  usePageMeta({
    title: 'Services Overview — PixelCraft Digital Nairobi',
    description:
      'Explore all 8 PixelCraft Digital service divisions: Web Development, E-commerce, Custom Software, Hosting, Domains, SEO, Maintenance, and Graphic Design.',
  });

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="border-b border-slate-800 pb-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Service Divisions
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Digital Engineering & Creative Solutions
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                From foundational company websites and M-Pesa e-commerce stores to bespoke internal business software, annual hosting, SEO, and graphic design—every service carries transparent starting prices.
              </p>
            </div>
            <CurrencySwitcher />
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>{SITE_CONFIG.disclosures.startingPriceNotice}</span>
          </div>
        </div>

        {/* 8 Service Divisions Detailed Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CATEGORIES_META.map((cat, idx) => {
            const pkgs = getPackagesByCategory(cat.id);
            const startingDisplay =
              cat.id === 'domains'
                ? currency === 'KES'
                  ? DOMAIN_PRICING[0].kesDisplay
                  : DOMAIN_PRICING[0].usdDisplay
                : pkgs[0]
                ? currency === 'KES'
                  ? pkgs[0].price.kes.display
                  : pkgs[0].price.usd.display
                : 'Custom quote';

            return (
              <div
                key={cat.id}
                className="p-7 rounded-2xl bg-[#0D1322] border border-slate-800 hover:border-blue-500/40 transition-colors flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-blue-400">0{idx + 1}</span>
                    <span className="font-mono tabular-nums font-bold text-white">
                      Starts at {startingDisplay}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white">{cat.title}</h2>
                    <p className="text-xs text-blue-300 mt-1 font-medium">{cat.tagline}</p>
                    <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {pkgs.length > 0 && (
                    <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Available Tiers ({currency})
                      </div>
                      {pkgs.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between text-xs text-slate-300"
                        >
                          <span className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                            <span>{p.name}</span>
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-white">
                            {currency === 'KES' ? p.price.kes.display : p.price.usd.display}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {cat.id === 'domains' && (
                    <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Indicative Extensions ({currency})
                      </div>
                      {DOMAIN_PRICING.slice(0, 4).map((d) => (
                        <div
                          key={d.id}
                          className="flex items-center justify-between text-xs text-slate-300"
                        >
                          <span className="font-mono font-semibold">{d.extension}</span>
                          <span className="font-mono tabular-nums text-white">
                            {currency === 'KES' ? d.kesDisplay : d.usdDisplay}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={cat.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300"
                  >
                    <span>Compare Packages & Limits</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/quote?category=${cat.id}&currency=${currency}`}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Services & Add-Ons */}
        <div className="pt-6 border-t border-slate-800">
          <AddonsGrid />
        </div>
      </div>
    </div>
  );
};
