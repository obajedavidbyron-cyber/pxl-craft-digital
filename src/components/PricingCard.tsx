import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, MessageCircle, Clock } from 'lucide-react';
import { PricingPackage } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { getCategoryMeta } from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';

interface PricingCardProps {
  pkg: PricingPackage;
  onSelectForQuote?: (pkg: PricingPackage) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg, onSelectForQuote }) => {
  const { currency, formatPackagePrice, setActiveSelection } = useCurrency();
  const categoryMeta = getCategoryMeta(pkg.categoryId);
  const serviceTitle = categoryMeta?.title || pkg.categoryId;
  const displayedPrice = formatPackagePrice(pkg.price);

  const billingLabel =
    pkg.billingCycle === 'monthly'
      ? 'Monthly recurring'
      : pkg.billingCycle === 'annual'
      ? 'Annual package'
      : 'Proposed starting price';

  const handleTrackSelection = () => {
    setActiveSelection({
      service: serviceTitle,
      packageName: pkg.name,
      priceDisplay: displayedPrice,
      currency,
    });
    if (onSelectForQuote) {
      onSelectForQuote(pkg);
    }
  };

  const whatsappText = `Hello PixelCraft Digital, I would like to request information on this package:\n- Service: ${serviceTitle}\n- Package: ${pkg.name}\n- Displayed Price: ${displayedPrice}\n- Currency: ${currency}`;

  const quoteUrl = `/quote?category=${encodeURIComponent(
    pkg.categoryId
  )}&package=${encodeURIComponent(pkg.id)}&price=${encodeURIComponent(
    displayedPrice
  )}&currency=${currency}`;

  return (
    <article
      onMouseEnter={() =>
        setActiveSelection({
          service: serviceTitle,
          packageName: pkg.name,
          priceDisplay: displayedPrice,
          currency,
        })
      }
      className={`rounded-2xl p-6 flex flex-col justify-between transition-colors text-left ${
        pkg.badge === 'Most Popular'
          ? 'bg-gradient-to-b from-[#131E3A] to-[#0D1322] border border-blue-500/70'
          : pkg.badge === 'Best Value'
          ? 'bg-gradient-to-b from-[#1A1635] to-[#0D1322] border border-purple-500/60'
          : 'bg-[#0D1322] border border-slate-800 hover:border-slate-700'
      }`}
    >
      <div>
        {/* Title & Optional Badge (used sparingly) */}
        <div className="flex items-start justify-between gap-2 min-h-[28px]">
          <h3 className="text-lg font-bold text-white leading-snug">{pkg.name}</h3>
          {pkg.badge && (
            <span
              className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md whitespace-nowrap shrink-0 ${
                pkg.badge === 'Most Popular'
                  ? 'bg-blue-600 text-white'
                  : 'bg-purple-600 text-white'
              }`}
            >
              {pkg.badge}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed min-h-[36px]">
          {pkg.tagline}
        </p>

        {/* Price Block */}
        <div className="mt-4 py-4 border-y border-slate-800/80">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>{billingLabel}</span>
            <span className="font-mono text-slate-500">{currency}</span>
          </div>
          <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
            {displayedPrice}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-blue-400 mt-1.5">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{pkg.timeline}</span>
          </div>
        </div>

        {/* Metadata line (clean unboxed text, zero-pill) */}
        <div className="mt-4 text-[11px] text-slate-400 space-y-1">
          <div>
            <span className="text-slate-500">Scope: </span>
            <span className="text-slate-300">{pkg.pageOrServiceLimit}</span>
          </div>
          <div>
            <span className="text-slate-500">Support: </span>
            <span className="text-slate-300">{pkg.supportLevel}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="mt-4 pt-4 border-t border-slate-800/70 space-y-2">
          {pkg.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {pkg.deliverablesNote && (
          <p className="mt-4 text-[11px] text-slate-400 bg-[#070A11] p-2.5 rounded-lg border border-slate-800/80 leading-relaxed">
            {pkg.deliverablesNote}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 pt-4 border-t border-slate-800 space-y-2.5">
        <p className="text-[11px] text-slate-400 leading-snug">
          <strong className="text-slate-300">Ideal for: </strong>
          {pkg.idealCustomer}
        </p>

        <Link
          to={quoteUrl}
          onClick={handleTrackSelection}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
            pkg.badge === 'Most Popular'
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : pkg.badge === 'Best Value'
              ? 'bg-purple-600 hover:bg-purple-500 text-white'
              : 'bg-slate-800 hover:bg-slate-700 text-white'
          }`}
        >
          <span>Request This Package</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTrackSelection}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium text-slate-300 bg-[#070A11] hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
          <span>Inquire on WhatsApp</span>
        </a>
      </div>
    </article>
  );
};
