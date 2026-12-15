import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PRICING_PACKAGES, getCategoryMeta } from '../config/pricingCatalogue';
import { useCurrency } from '../context/CurrencyContext';

interface WhatsAppButtonProps {
  inline?: boolean;
  text?: string;
  className?: string;
  customMessage?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  inline = false,
  text = 'Chat on WhatsApp',
  className = '',
  customMessage,
}) => {
  const { currency, activeSelection } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPkgId, setSelectedPkgId] = useState<string>('starter-website');
  const [userMsg, setUserMsg] = useState('');

  const selectedPkg = PRICING_PACKAGES.find((p) => p.id === selectedPkgId) || PRICING_PACKAGES[0];
  const categoryMeta = getCategoryMeta(selectedPkg.categoryId);

  const resolvedService = activeSelection?.service || categoryMeta?.title || 'Web Development';
  const resolvedPackage = activeSelection?.packageName || selectedPkg.name;
  const resolvedPrice =
    activeSelection?.priceDisplay ||
    (currency === 'KES' ? selectedPkg.price.kes.display : selectedPkg.price.usd.display);
  const resolvedCurrency = activeSelection?.currency || currency;

  const structuredPackageMessage = `Hello ${SITE_CONFIG.businessName}, I am inquiring about:\n- Service: ${resolvedService}\n- Package: ${resolvedPackage}\n- Displayed Price: ${resolvedPrice}\n- Currency: ${resolvedCurrency}${
    userMsg.trim() ? `\n- Notes: ${userMsg.trim()}` : ''
  }`;

  const defaultMessage = customMessage || structuredPackageMessage;

  const getWhatsAppUrl = (msg: string) => {
    return `https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
      msg || defaultMessage
    )}`;
  };

  if (inline) {
    return (
      <a
        href={getWhatsAppUrl(defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 whitespace-nowrap ${className}`}
      >
        <MessageCircle className="w-4 h-4 fill-slate-950 text-transparent" />
        <span>{text}</span>
        <ArrowUpRight className="w-4 h-4" />
      </a>
    );
  }

  const handleQuickPkgChange = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    const pkg = PRICING_PACKAGES.find((p) => p.id === pkgId);
    if (pkg) {
      const cat = getCategoryMeta(pkg.categoryId);
      const priceStr = currency === 'KES' ? pkg.price.kes.display : pkg.price.usd.display;
      // Compute live url preview based on manual selection
      void cat;
      void priceStr;
    }
  };

  const manualPkg = PRICING_PACKAGES.find((p) => p.id === selectedPkgId) || PRICING_PACKAGES[0];
  const manualCat = getCategoryMeta(manualPkg.categoryId);
  const manualPrice =
    currency === 'KES' ? manualPkg.price.kes.display : manualPkg.price.usd.display;

  const finalPopoverMessage = activeSelection
    ? structuredPackageMessage
    : `Hello ${SITE_CONFIG.businessName}, I am inquiring about:\n- Service: ${
        manualCat?.title || manualPkg.categoryId
      }\n- Package: ${manualPkg.name}\n- Displayed Price: ${manualPrice}\n- Currency: ${currency}${
        userMsg.trim() ? `\n- Notes: ${userMsg.trim()}` : ''
      }`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-[#0D1322] border border-slate-700/80 shadow-2xl p-4 text-left">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                <MessageCircle className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{SITE_CONFIG.businessName}</h4>
                <p className="text-[11px] text-slate-400">
                  WhatsApp Desk · {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Close WhatsApp inquiry popover"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-3 space-y-3">
            {activeSelection ? (
              <div className="p-3 rounded-xl bg-[#070A11] border border-slate-800 text-xs space-y-1">
                <div className="text-[11px] text-blue-400 font-semibold">
                  Selected Catalogue Package
                </div>
                <div className="font-bold text-white">{activeSelection.packageName}</div>
                <div className="text-[11px] text-slate-400">
                  {activeSelection.service} ·{' '}
                  <span className="font-mono text-white">{activeSelection.priceDisplay}</span> (
                  {activeSelection.currency})
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="wa-pkg-select"
                  className="block text-[11px] font-medium text-slate-400 mb-1"
                >
                  Select Package to Inquire ({currency}):
                </label>
                <select
                  id="wa-pkg-select"
                  value={selectedPkgId}
                  onChange={(e) => handleQuickPkgChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#070A11] border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  {PRICING_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} (
                      {currency === 'KES' ? pkg.price.kes.display : pkg.price.usd.display})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="wa-custom-msg"
                className="block text-[11px] font-medium text-slate-400 mb-1"
              >
                Additional Notes (Optional):
              </label>
              <textarea
                id="wa-custom-msg"
                rows={2}
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Share your business name or project questions..."
                className="w-full px-3 py-2 text-xs bg-[#070A11] border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <a
              href={getWhatsAppUrl(finalPopoverMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 font-bold rounded-lg text-xs transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open WhatsApp with Prefilled Package</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp contact widget"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 shadow-xl transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline text-xs font-bold whitespace-nowrap">
          WhatsApp
        </span>
      </button>
    </div>
  );
};
