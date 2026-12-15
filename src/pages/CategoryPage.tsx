import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info, ShieldAlert } from 'lucide-react';
import {
  getCategoryMeta,
  getPackagesByCategory,
} from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { CurrencySwitcher } from '../components/CurrencySwitcher';
import { PricingCard } from '../components/PricingCard';
import { PricingComparison } from '../components/PricingComparison';
import { DomainRegistrationTable } from '../components/DomainRegistrationTable';
import { AddonsGrid } from '../components/AddonsGrid';
import { useCurrency } from '../context/CurrencyContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CatalogueCategoryId } from '../types';

interface CategoryPageProps {
  categoryId: CatalogueCategoryId;
  includeDomains?: boolean;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryId,
  includeDomains = false,
}) => {
  const { currency } = useCurrency();
  const meta = getCategoryMeta(categoryId);
  const packages = getPackagesByCategory(categoryId);

  usePageMeta({
    title: `${meta?.title || 'Service Pricing'} — PixelCraft Digital`,
    description:
      meta?.description ||
      'Transparent digital service packages in KES and USD from PixelCraft Digital.',
  });

  if (!meta) return null;

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb + Header */}
        <div className="space-y-6 border-b border-slate-800 pb-10">
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Full Price Catalogue</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                {meta.shortTitle} Packages · {currency}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {includeDomains ? 'Hosting & Domain Registration' : meta.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {meta.description}
              </p>
            </div>

            <CurrencySwitcher />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#0D1322] border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5">Billing Structure</strong>
                {meta.billingNote}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#0D1322] border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
              <ShieldAlert className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5">Scope & Policy Notice</strong>
                {meta.policyNote}
              </div>
            </div>
          </div>
        </div>

        {/* Special distinction note for SEO */}
        {categoryId === 'seo' && (
          <div className="p-5 rounded-2xl bg-[#11182C] border border-blue-500/30 text-xs text-slate-200 leading-relaxed space-y-1">
            <strong className="text-white text-sm block">
              Ongoing Monthly SEO vs. One-Time Website SEO Setup
            </strong>
            <p className="text-slate-300">
              Website development packages include foundational one-time technical markup and metadata setup at launch. The monthly SEO packages below are recurring ongoing growth campaigns covering keyword expansion, content optimization, Google Business Profile tuning, and monthly performance reporting. Search engine rankings are never guaranteed.
            </p>
          </div>
        )}

        {/* Special assessment note for Custom Software */}
        {categoryId === 'custom-software' && (
          <div className="p-5 rounded-2xl bg-[#14122B] border border-purple-500/30 text-xs text-slate-200 leading-relaxed space-y-1">
            <strong className="text-white text-sm block">
              Mandatory Technical Assessment Prior to Quotation
            </strong>
            <p className="text-slate-300">
              All custom software systems require a formal workflow review and technical architecture assessment before issuing a final binding quotation and project timeline.
            </p>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            packages.length === 3
              ? 'lg:grid-cols-3'
              : packages.length >= 4
              ? 'lg:grid-cols-4'
              : 'lg:grid-cols-3'
          } gap-6`}
        >
          {packages.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Side-by-Side Comparison */}
        <PricingComparison
          packages={packages}
          title={`${meta.title} Comparison (${currency})`}
        />

        {/* Domain Registration Section when on Hosting & Domains route */}
        {includeDomains && (
          <div className="space-y-4 pt-4">
            <h2 className="text-2xl font-extrabold text-white">
              Domain Registration Rates
            </h2>
            <DomainRegistrationTable />
          </div>
        )}

        {/* Relevant Add-ons */}
        {(categoryId === 'web-development' || categoryId === 'ecommerce') && (
          <div className="pt-4 border-t border-slate-800">
            <AddonsGrid />
          </div>
        )}

        {/* Footer CTA */}
        <div className="p-8 rounded-3xl bg-[#0D1322] border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">
              Need a Custom Written Quotation for {meta.shortTitle}?
            </h3>
            <p className="text-xs text-slate-400">
              {SITE_CONFIG.disclosures.startingPriceNotice}
            </p>
          </div>
          <Link
            to={`/quote?category=${categoryId}&currency=${currency}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 whitespace-nowrap shrink-0"
          >
            <span>Request {meta.shortTitle} Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
