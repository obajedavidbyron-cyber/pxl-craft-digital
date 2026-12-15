import React from 'react';
import { Link } from 'react-router-dom';
import { Globe2, ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import { PRICING_PACKAGES } from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { useCurrency } from '../context/CurrencyContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PricingPackage } from '../types';

export const InternationalPricing: React.FC = () => {
  const { setCurrency } = useCurrency();

  usePageMeta({
    title: 'International Pricing (USD) — PixelCraft Digital',
    description:
      'Dedicated commercial USD starting packages for international clients across website development, e-commerce, custom software, monthly retainers, and graphic design.',
  });

  const websitePkgs = PRICING_PACKAGES.filter((p) => p.categoryId === 'web-development');
  const ecommercePkgs = PRICING_PACKAGES.filter((p) => p.categoryId === 'ecommerce');
  const softwarePkgs = PRICING_PACKAGES.filter((p) => p.categoryId === 'custom-software');
  const monthlyPkgs = PRICING_PACKAGES.filter(
    (p) => p.categoryId === 'maintenance' || p.categoryId === 'seo'
  );
  const designPkgs = PRICING_PACKAGES.filter((p) => p.categoryId === 'graphic-design');

  const groups: { title: string; subtitle: string; items: PricingPackage[] }[] = [
    {
      title: 'Website Development (USD)',
      subtitle: 'One-time commercial project starting packages for international businesses.',
      items: websitePkgs,
    },
    {
      title: 'E-commerce Development (USD)',
      subtitle: 'Global storefronts supporting multi-currency card gateways and inventory.',
      items: ecommercePkgs,
    },
    {
      title: 'Custom Software & Web Systems (USD)',
      subtitle: 'Assessed technically prior to issuing a binding international quotation.',
      items: softwarePkgs,
    },
    {
      title: 'Monthly Services (Maintenance & SEO — USD)',
      subtitle: 'Ongoing recurring technical care and search visibility retainers.',
      items: monthlyPkgs,
    },
    {
      title: 'Graphic Design & Brand Identity (USD)',
      subtitle: 'Logos, corporate stationery, business profiles, and marketing assets.',
      items: designPkgs,
    },
  ];

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="border-b border-slate-800 pb-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400">
                <Globe2 className="w-4 h-4" />
                <span>International Client Catalogue · USD ($)</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                International Commercial Pricing
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Separate commercial USD packages structured specifically for international businesses, remote founders, NGOs, and diaspora-led ventures—independent from Kenyan domestic pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/catalogue"
                onClick={() => setCurrency('KES')}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-[#0D1322] border border-slate-800 hover:text-white transition-colors"
              >
                Switch to Kenyan Catalogue (KES)
              </Link>
              <Link
                to="/quote?currency=USD"
                onClick={() => setCurrency('USD')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition-colors"
              >
                <span>Request USD Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Mandatory International Disclosures */}
          <div className="p-6 rounded-2xl bg-[#0D1322] border border-purple-500/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
              <Info className="w-4 h-4" />
              <span>Important International Commercial Disclosures</span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-300">
              {SITE_CONFIG.disclosures.internationalNotice.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Commercial USD Groups */}
        <div className="space-y-16">
          {groups.map((group) => (
            <section key={group.title} className="space-y-6">
              <div className="border-b border-slate-800/80 pb-3">
                <h2 className="text-2xl font-extrabold text-white">{group.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((pkg) => {
                  const whatsappMsg = `Hello PixelCraft Digital, I am an international client inquiring about:\n- Package: ${pkg.name}\n- Displayed Price: ${pkg.price.usd.display}\n- Currency: USD`;

                  return (
                    <div
                      key={pkg.id}
                      className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 hover:border-purple-500/50 transition-colors flex flex-col justify-between space-y-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold text-white">{pkg.name}</h3>
                          <span className="text-base font-extrabold font-mono tabular-nums text-purple-400 whitespace-nowrap shrink-0">
                            {pkg.price.usd.display}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          {pkg.tagline}
                        </p>

                        <ul className="mt-4 pt-4 border-t border-slate-800/80 space-y-1.5">
                          {pkg.features.slice(0, 5).map((feat, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                              <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                        <Link
                          to={`/quote?category=${pkg.categoryId}&package=${pkg.id}&price=${encodeURIComponent(
                            pkg.price.usd.display
                          )}&currency=USD`}
                          onClick={() => setCurrency('USD')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition-colors"
                        >
                          <span>Request This Package</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <a
                          href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                            whatsappMsg
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-[#070A11] border border-slate-800"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
