import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Calculator } from 'lucide-react';
import { ASSETS } from '../data/agencyData';
import { CurrencySwitcher } from './CurrencySwitcher';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-14 pb-20 md:pt-20 md:pb-24 overflow-hidden border-b border-slate-800/80">
      {/* Subtle dark ambient accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-36 left-1/3 w-[720px] h-[420px] bg-blue-600/12 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 right-0 w-[420px] h-[360px] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-medium">
              <span className="text-blue-400 font-semibold">PixelCraft Digital</span>
              <span aria-hidden="true">·</span>
              <span>Nairobi, Kenya</span>
              <span aria-hidden="true">·</span>
              <span>Commercial Service & Pricing Catalogue</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08] text-balance">
              Transparent Digital Pricing Built for Serious Growth.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Explore structured starting packages across web development, e-commerce with M-Pesa, custom software systems, hosting, SEO, maintenance, and brand identity—engineered in Nairobi for Kenyan and international businesses.
            </p>

            {/* Primary CTA + Secondary Catalogue Action */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                to="/catalogue"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Layers className="w-4 h-4" />
                <span>Browse Full Price Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-[#0F172A] hover:bg-slate-800 border border-slate-700/80 transition-colors whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4 text-purple-400" />
                <span>Request Custom Quote</span>
              </Link>
            </div>

            {/* Active Currency Bar */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CurrencySwitcher />
            </div>
          </div>

          {/* Right Column Visual */}
          <div className="lg:col-span-5 relative flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#0D1322] min-h-[340px] lg:min-h-full">
              <img
                src={ASSETS.heroWorkspace}
                alt="PixelCraft Digital web engineering studio workspace in Nairobi"
                className="w-full h-full object-cover"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A11] via-[#070A11]/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#070A11]/90 backdrop-blur-md border border-slate-800 rounded-xl p-4 text-left space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Starting Packages</span>
                  <span className="font-mono tabular-nums text-blue-400">KES · USD</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-800/80 text-[11px]">
                  <div>
                    <div className="text-slate-400">Websites</div>
                    <div className="font-mono tabular-nums font-semibold text-white">From KSh 15k</div>
                  </div>
                  <div>
                    <div className="text-slate-400">E-commerce</div>
                    <div className="font-mono tabular-nums font-semibold text-white">From KSh 45k</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Software</div>
                    <div className="font-mono tabular-nums font-semibold text-white">From KSh 80k</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
