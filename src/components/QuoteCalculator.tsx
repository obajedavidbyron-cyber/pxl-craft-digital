import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Check, RotateCcw, ArrowRight, MessageCircle, Info } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import {
  PRICING_PACKAGES,
  ADDON_SERVICES,
  DOMAIN_PRICING,
  SERVICE_CATEGORIES_META,
} from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { CatalogueCategoryId } from '../types';

export const QuoteCalculator: React.FC = () => {
  const { currency } = useCurrency();

  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([]);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [selectedDomainId, setSelectedDomainId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<CatalogueCategoryId>('web-development');

  const togglePackage = (id: string) => {
    setSelectedPackageIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setSelectedPackageIds([]);
    setSelectedAddonIds([]);
    setSelectedDomainId('');
  };

  const selectedPackages = useMemo(
    () => PRICING_PACKAGES.filter((p) => selectedPackageIds.includes(p.id)),
    [selectedPackageIds]
  );

  const selectedAddons = useMemo(
    () => ADDON_SERVICES.filter((a) => selectedAddonIds.includes(a.id)),
    [selectedAddonIds]
  );

  const selectedDomain = useMemo(
    () => DOMAIN_PRICING.find((d) => d.id === selectedDomainId) || null,
    [selectedDomainId]
  );

  const totals = useMemo(() => {
    let oneTime = 0;
    let monthly = 0;
    let annual = 0;

    selectedPackages.forEach((pkg) => {
      const amount = currency === 'KES' ? pkg.price.kes.amount : pkg.price.usd.amount;
      if (pkg.billingCycle === 'one-time') oneTime += amount;
      if (pkg.billingCycle === 'monthly') monthly += amount;
      if (pkg.billingCycle === 'annual') annual += amount;
    });

    selectedAddons.forEach((addon) => {
      oneTime += currency === 'KES' ? addon.kesAmount : addon.usdAmount;
    });

    if (selectedDomain) {
      const domAmt = currency === 'KES' ? selectedDomain.kesAmount : selectedDomain.usdAmount;
      if (domAmt) annual += domAmt;
    }

    return { oneTime, monthly, annual };
  }, [selectedPackages, selectedAddons, selectedDomain, currency]);

  const formatAmount = (amount: number) => {
    return currency === 'KES'
      ? `KSh ${amount.toLocaleString()}`
      : `$${amount.toLocaleString()}`;
  };

  const hasSelections =
    selectedPackages.length > 0 || selectedAddons.length > 0 || selectedDomain !== null;

  const summaryItemsList = [
    ...selectedPackages.map(
      (p) => `${p.name} (${currency === 'KES' ? p.price.kes.display : p.price.usd.display})`
    ),
    ...selectedAddons.map(
      (a) => `${a.name} (${currency === 'KES' ? a.kesDisplay : a.usdDisplay})`
    ),
    ...(selectedDomain
      ? [
          `Domain ${selectedDomain.extension} (${
            currency === 'KES' ? selectedDomain.kesDisplay : selectedDomain.usdDisplay
          })`,
        ]
      : []),
  ];

  const whatsappCalculatorMsg = `Hello PixelCraft Digital, I built a multi-service estimate on your Pricing Catalogue (${currency}):\n${summaryItemsList
    .map((i) => `- ${i}`)
    .join('\n')}\n\nEstimated Starting Totals:\n- One-Time Build: ${formatAmount(
    totals.oneTime
  )}\n- Monthly Recurring: ${formatAmount(totals.monthly)}/mo\n- Annual Hosting/Domain: ${formatAmount(
    totals.annual
  )}/yr\n\nPlease share a formal written quotation.`;

  const quoteLink = `/quote?currency=${currency}&estimate=${encodeURIComponent(
    summaryItemsList.join('; ')
  )}&oneTime=${totals.oneTime}&monthly=${totals.monthly}&annual=${totals.annual}`;

  const packageTabs = SERVICE_CATEGORIES_META.filter((c) => c.id !== 'domains');
  const visiblePackages = PRICING_PACKAGES.filter((p) => p.categoryId === activeTab);

  return (
    <div className="rounded-3xl bg-[#0D1322] border border-slate-800 p-6 sm:p-10 text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Custom Quote Calculator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
            Build a Combined Service Estimate
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-2xl">
            Select only the packages, add-ons, and domain options you want. Nothing is pre-selected or added automatically without your explicit choice.
          </p>
        </div>

        {hasSelections && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 bg-[#070A11] hover:text-white border border-slate-800 shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Selections</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* Left: Multi-service Selection */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Packages by Category */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Select Service Packages (Optional multi-select)
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {packageTabs.map((cat) => {
                const countInCat = PRICING_PACKAGES.filter(
                  (p) => p.categoryId === cat.id && selectedPackageIds.includes(p.id)
                ).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveTab(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === cat.id
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-[#070A11] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.shortTitle}
                    {countInCat > 0 ? ` (${countInCat})` : ''}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {visiblePackages.map((pkg) => {
                const checked = selectedPackageIds.includes(pkg.id);
                const priceText =
                  currency === 'KES' ? pkg.price.kes.display : pkg.price.usd.display;

                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => togglePackage(pkg.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      checked
                        ? 'border-blue-500 bg-blue-950/35 text-white'
                        : 'border-slate-800 bg-[#070A11] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-blue-600 border-blue-500 text-white'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">{pkg.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
                          {priceText}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Optional Domain */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              2. Optional Domain Registration (Annual Indicative)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DOMAIN_PRICING.filter((d) => d.kesAmount !== null).map((dom) => {
                const isSelected = selectedDomainId === dom.id;
                return (
                  <button
                    key={dom.id}
                    type="button"
                    onClick={() => setSelectedDomainId(isSelected ? '' : dom.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-purple-500 bg-purple-950/35 text-white'
                        : 'border-slate-800 bg-[#070A11] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white font-mono">{dom.extension}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
                      {currency === 'KES' ? dom.kesDisplay : dom.usdDisplay}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Additional Services & Add-ons */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              3. Optional Add-Ons & Integrations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ADDON_SERVICES.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      checked
                        ? 'border-blue-500 bg-blue-950/30 text-white'
                        : 'border-slate-800 bg-[#070A11] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-blue-600 border-blue-500 text-white'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-xs truncate">{addon.name}</span>
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400 shrink-0">
                      {currency === 'KES' ? addon.kesDisplay : addon.usdDisplay}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Transparent Summary Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-[#070A11] border border-slate-800 p-6 space-y-5 sticky top-24">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Estimated Starting-Price Summary</h3>
            <span className="text-xs font-mono text-blue-400">{currency} Catalogue</span>
          </div>

          {!hasSelections ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs text-slate-400">
                Select one or more packages, domains, or add-ons on the left to calculate an estimated starting total.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {selectedPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-slate-800/60"
                >
                  <div className="text-slate-200 font-medium">{pkg.name}</div>
                  <div className="font-mono tabular-nums text-white shrink-0">
                    {currency === 'KES' ? pkg.price.kes.display : pkg.price.usd.display}
                  </div>
                </div>
              ))}
              {selectedDomain && (
                <div className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-slate-800/60">
                  <div className="text-slate-200 font-medium">
                    Domain ({selectedDomain.extension})
                  </div>
                  <div className="font-mono tabular-nums text-white shrink-0">
                    {currency === 'KES' ? selectedDomain.kesDisplay : selectedDomain.usdDisplay}
                  </div>
                </div>
              )}
              {selectedAddons.map((addon) => (
                <div
                  key={addon.id}
                  className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-slate-800/60"
                >
                  <div className="text-slate-300">{addon.name}</div>
                  <div className="font-mono tabular-nums text-white shrink-0">
                    {currency === 'KES' ? addon.kesDisplay : addon.usdDisplay}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Separated One-time vs Monthly vs Annual Totals */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">One-Time Project Starting Total</span>
              <span className="text-base font-extrabold text-white font-mono tabular-nums">
                {formatAmount(totals.oneTime)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Monthly Recurring (SEO / Maintenance)</span>
              <span className="font-bold text-blue-400 font-mono tabular-nums">
                {formatAmount(totals.monthly)}/mo
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Annual Subscriptions (Hosting / Domain)</span>
              <span className="font-bold text-purple-400 font-mono tabular-nums">
                {formatAmount(totals.annual)}/yr
              </span>
            </div>
          </div>

          {/* Mandatory Non-Binding Notice */}
          <div className="p-3 rounded-xl bg-[#0D1322] border border-slate-800 flex items-start gap-2.5 text-[11px] text-slate-400 leading-relaxed">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-200">Estimated Starting-Price Total: </strong>
              This figure is a baseline estimate, not a final binding quotation. Custom requirements and third-party provider rates are confirmed in a written proposal.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <Link
              to={hasSelections ? quoteLink : `/quote?currency=${currency}`}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
            >
              <span>Request Combined Written Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {hasSelections && (
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                  whatsappCalculatorMsg
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-950 bg-[#25D366] hover:bg-[#20BD5A] transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Send Estimate via WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
