import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Globe2, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  SERVICE_CATEGORIES_META,
  getPackagesByCategory,
} from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { CurrencySwitcher } from '../components/CurrencySwitcher';
import { ServiceCategories } from '../components/ServiceCategories';
import { PricingCard } from '../components/PricingCard';
import { PricingComparison } from '../components/PricingComparison';
import { DomainRegistrationTable } from '../components/DomainRegistrationTable';
import { AddonsGrid } from '../components/AddonsGrid';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { useCurrency } from '../context/CurrencyContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CatalogueCategoryId } from '../types';

export const Catalogue: React.FC = () => {
  const { currency } = useCurrency();
  const [activeFilter, setActiveFilter] = useState<CatalogueCategoryId | 'all'>('all');

  usePageMeta({
    title: 'Service Price Catalogue (KES & USD) — PixelCraft Digital',
    description:
      'Compare complete PixelCraft Digital packages in KES and USD: websites, e-commerce, custom software, hosting, domains, SEO, maintenance, and graphic design.',
  });

  const visibleCategories =
    activeFilter === 'all'
      ? SERVICE_CATEGORIES_META
      : SERVICE_CATEGORIES_META.filter((c) => c.id === activeFilter);

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="space-y-6 border-b border-slate-800 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Commercial Service Price Catalogue
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Transparent Digital Packages & Starting Rates
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Explore separate commercial pricing for Kenyan businesses (KES) and international clients (USD). Compare deliverables side by side or combine services using the custom quote calculator below.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <CurrencySwitcher />
              <Link
                to="/international-pricing"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300"
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>View Dedicated International Pricing Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Starting Price & 3rd-Party Costs Disclosure */}
          <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Pricing Policy: </strong>
              {SITE_CONFIG.disclosures.startingPriceNotice}{' '}
              {SITE_CONFIG.disclosures.thirdPartyCostsNotice}
            </div>
          </div>

          {/* Service Category Filter Tabs */}
          <div className="pt-2 space-y-2.5">
            <div className="text-xs font-semibold text-slate-400">
              Filter by Service Category:
            </div>
            <ServiceCategories
              mode="filter"
              activeCategory={activeFilter}
              onSelectCategory={setActiveFilter}
              showAllOption={true}
            />
          </div>
        </div>

        {/* Rendered Categories */}
        <div className="space-y-20">
          {visibleCategories.map((cat) => {
            if (cat.id === 'domains') {
              return (
                <section key={cat.id} id={cat.id} className="space-y-6 scroll-mt-24">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        Domain Registration
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                        {cat.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                        {cat.description}
                      </p>
                    </div>
                    <Link
                      to={cat.route}
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Hosting & Domains Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <DomainRegistrationTable />
                </section>
              );
            }

            const packages = getPackagesByCategory(cat.id);

            return (
              <section key={cat.id} id={cat.id} className="space-y-8 scroll-mt-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/70 pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold uppercase tracking-wider">
                      <span>{cat.shortTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-400 normal-case font-normal">
                        {cat.billingNote}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-3xl">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    to={cat.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 shrink-0"
                  >
                    <span>Dedicated Category Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Package Cards Grid */}
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 ${
                    packages.length === 3
                      ? 'lg:grid-cols-3'
                      : packages.length >= 4
                      ? 'lg:grid-cols-4'
                      : 'lg:grid-cols-3'
                  } gap-5`}
                >
                  {packages.map((pkg) => (
                    <PricingCard key={pkg.id} pkg={pkg} />
                  ))}
                </div>

                {/* Policy Note */}
                <p className="text-xs text-slate-400 bg-[#0D1322] px-4 py-3 rounded-xl border border-slate-800/80">
                  <strong className="text-slate-200">Scope Note: </strong>
                  {cat.policyNote}
                </p>

                {/* Side-by-Side Comparison Table */}
                <PricingComparison
                  packages={packages}
                  title={`${cat.title} — Side-by-Side Comparison (${currency})`}
                />
              </section>
            );
          })}
        </div>

        {/* Additional Services & Add-Ons */}
        <section id="addons" className="pt-4 border-t border-slate-800">
          <AddonsGrid />
        </section>

        {/* Interactive Multi-Service Quote Calculator */}
        <section id="calculator" className="pt-4">
          <QuoteCalculator />
        </section>

        {/* Business & Pricing Rules Summary */}
        <section className="rounded-3xl bg-[#0D1322] border border-slate-800 p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Commercial Terms & Pricing Governance</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.disclosures.businessRules.map((rule) => (
              <div key={rule.title} className="space-y-1.5">
                <h3 className="text-sm font-bold text-white">{rule.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
