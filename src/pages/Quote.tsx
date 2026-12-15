import React from 'react';
import { Link } from 'react-router-dom';
import { Info, ArrowLeft } from 'lucide-react';
import { QuoteRequestForm } from '../components/QuoteRequestForm';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export const Quote: React.FC = () => {
  usePageMeta({
    title: 'Request a Quote — PixelCraft Digital',
    description:
      'Submit a project quotation request to PixelCraft Digital in KES or USD. Pre-select any service package from our commercial price catalogue.',
  });

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Service Price Catalogue</span>
          </Link>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Request a Quotation
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Get Your Written Project Quotation
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Confirm your selected service package, preferred currency (KES or USD), budget range, and project timeline. We respond with an itemized written proposal and schedule.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1322] border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              {SITE_CONFIG.disclosures.startingPriceNotice}{' '}
              {SITE_CONFIG.disclosures.thirdPartyCostsNotice}
            </span>
          </div>
        </div>

        <QuoteRequestForm />
      </div>
    </div>
  );
};
