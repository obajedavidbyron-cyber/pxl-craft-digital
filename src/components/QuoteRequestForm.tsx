import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  Mail,
  Copy,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  PRICING_PACKAGES,
  SERVICE_CATEGORIES_META,
} from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import { NEXT_STEPS } from '../data/agencyData';
import { useCurrency } from '../context/CurrencyContext';
import { submitInquiryForm, FormSubmissionResult } from '../utils/formSubmit';
import { CatalogueCategoryId, CurrencyCode } from '../types';

export const QuoteRequestForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { currency: activeCurrency, setCurrency: setGlobalCurrency } = useCurrency();

  const [currency, setCurrency] = useState<CurrencyCode>(activeCurrency);
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogueCategoryId>('web-development');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('business-website');
  const [customEstimateNote, setCustomEstimateNote] = useState<string>('');

  const [contactName, setContactName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('2 – 4 weeks');
  const [projectDescription, setProjectDescription] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<FormSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync URL query params from PricingCard ("Request This Package") or QuoteCalculator
  useEffect(() => {
    const paramCurrency = searchParams.get('currency');
    if (paramCurrency === 'KES' || paramCurrency === 'USD') {
      setCurrency(paramCurrency);
      setGlobalCurrency(paramCurrency);
    }

    const paramCat = searchParams.get('category') as CatalogueCategoryId | null;
    if (paramCat && SERVICE_CATEGORIES_META.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
      const firstPkg = PRICING_PACKAGES.find((p) => p.categoryId === paramCat);
      if (firstPkg) setSelectedPackageId(firstPkg.id);
    }

    const paramPkg = searchParams.get('package');
    if (paramPkg) {
      const matched = PRICING_PACKAGES.find((p) => p.id === paramPkg);
      if (matched) {
        setSelectedCategory(matched.categoryId);
        setSelectedPackageId(matched.id);
      }
    }

    const paramEstimate = searchParams.get('estimate');
    if (paramEstimate) {
      const oneTime = searchParams.get('oneTime') || '0';
      const monthly = searchParams.get('monthly') || '0';
      const annual = searchParams.get('annual') || '0';
      setCustomEstimateNote(
        `Combined Calculator Estimate (${paramCurrency || activeCurrency}): ${paramEstimate} | One-Time: ${oneTime}, Monthly: ${monthly}/mo, Annual: ${annual}/yr`
      );
      setSelectedPackageId('custom-combined');
      setProjectDescription((prev) =>
        prev.trim()
          ? prev
          : `Combined services selected: ${paramEstimate}. Please provide a written quotation.`
      );
    }
  }, [searchParams, activeCurrency, setGlobalCurrency]);

  const packagesInSelectedCategory = PRICING_PACKAGES.filter(
    (p) => p.categoryId === selectedCategory
  );

  const selectedCategoryObj = SERVICE_CATEGORIES_META.find(
    (c) => c.id === selectedCategory
  );
  const selectedPackageObj = PRICING_PACKAGES.find((p) => p.id === selectedPackageId);

  const displayedPackagePrice = selectedPackageObj
    ? currency === 'KES'
      ? selectedPackageObj.price.kes.display
      : selectedPackageObj.price.usd.display
    : 'Custom / Combined Scope';

  const budgetOptionsKES = [
    'KSh 15,000 – 35,000',
    'KSh 35,000 – 85,000',
    'KSh 85,000 – 150,000',
    'KSh 150,000 – 250,000+',
    'Monthly / Annual Retainer Only',
    'Flexible / Based on Written Assessment',
  ];

  const budgetOptionsUSD = [
    '$150 – $350',
    '$350 – $850',
    '$850 – $1,500',
    '$1,500 – $2,500+',
    'Monthly / Annual Subscription Only',
    'Flexible / Based on Written Assessment',
  ];

  useEffect(() => {
    const options = currency === 'KES' ? budgetOptionsKES : budgetOptionsUSD;
    if (!budgetRange || !options.includes(budgetRange)) {
      setBudgetRange(options[1]);
    }
  }, [currency]);

  const timelineOptions = [
    'Urgent (1 – 2 weeks)',
    '2 – 4 weeks',
    '1 – 2 months',
    'Flexible / Milestone-driven',
  ];

  const handleCategoryChange = (nextCat: CatalogueCategoryId) => {
    setSelectedCategory(nextCat);
    const matching = PRICING_PACKAGES.filter((p) => p.categoryId === nextCat);
    if (matching.length > 0) {
      setSelectedPackageId(matching[0].id);
    } else {
      setSelectedPackageId('custom-combined');
    }
  };

  const handleCurrencyToggle = (next: CurrencyCode) => {
    setCurrency(next);
    setGlobalCurrency(next);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!contactName.trim()) errs.contactName = 'Please enter your full name.';
    if (!email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) {
      errs.phone = 'Please provide a phone or WhatsApp number.';
    }
    if (!projectDescription.trim() || projectDescription.trim().length < 15) {
      errs.projectDescription =
        'Please describe your project requirements (minimum 15 characters).';
    }
    if (!privacyConsent) {
      errs.privacyConsent =
        'Please confirm consent so we can process and respond to your quotation request.';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    const serviceLabel = selectedCategoryObj?.title || selectedCategory;
    const packageLabel =
      selectedPackageId === 'custom-combined'
        ? 'Combined / Custom Scope'
        : selectedPackageObj?.name || selectedPackageId;

    const payload = {
      formType: 'Catalogue Quotation Request',
      contactName,
      businessName: businessName || 'N/A',
      email,
      phone,
      selectedService: serviceLabel,
      selectedPackage: packageLabel,
      displayedPrice: displayedPackagePrice,
      currency,
      budgetRange,
      timeline,
      customEstimateNote: customEstimateNote || 'None',
      projectDescription,
    };

    const res = await submitInquiryForm(payload);
    setSubmissionResult(res);
    setSubmitting(false);
    setIsSubmitted(true);
  };

  const getWhatsAppQuoteUrl = () => {
    const serviceLabel = selectedCategoryObj?.title || selectedCategory;
    const packageLabel =
      selectedPackageId === 'custom-combined'
        ? 'Combined / Custom Scope'
        : selectedPackageObj?.name || selectedPackageId;

    const text = `*PIXELCRAFT DIGITAL QUOTATION REQUEST*\n*Name:* ${contactName}\n*Business:* ${
      businessName || 'N/A'
    }\n*Email:* ${email}\n*Phone:* ${phone}\n*Selected Service:* ${serviceLabel}\n*Selected Package:* ${packageLabel}\n*Displayed Price:* ${displayedPackagePrice}\n*Currency:* ${currency}\n*Budget Range:* ${budgetRange}\n*Expected Timeline:* ${timeline}\n*Project Brief:* ${projectDescription}`;
    return `https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(text)}`;
  };

  const getEmailSubject = () => {
    const packageLabel =
      selectedPackageId === 'custom-combined'
        ? 'Custom Scope'
        : selectedPackageObj?.name || selectedCategory;
    return `Quotation Request: ${contactName} - ${packageLabel} (${currency})`;
  };

  const getEmailBody = () => {
    const serviceLabel = selectedCategoryObj?.title || selectedCategory;
    const packageLabel =
      selectedPackageId === 'custom-combined'
        ? 'Combined / Custom Scope'
        : selectedPackageObj?.name || selectedPackageId;
    return `Hello PixelCraft Digital,\n\nI would like to request a formal written quotation:\n\nContact Name: ${contactName}\nBusiness Name: ${
      businessName || 'N/A'
    }\nEmail: ${email}\nPhone/WhatsApp: ${phone}\n\nSelected Service: ${serviceLabel}\nSelected Package: ${packageLabel}\nAdvertised Starting Price: ${displayedPackagePrice}\nPreferred Currency: ${currency}\nBudget Range: ${budgetRange}\nExpected Timeline: ${timeline}\n${
      customEstimateNote ? `Calculator Summary: ${customEstimateNote}\n` : ''
    }\nProject Description:\n${projectDescription}\n\n---\nPrepared via PixelCraft Digital Pricing Catalogue`;
  };

  const copySummary = () => {
    navigator.clipboard.writeText(getEmailBody());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#0D1322] border border-slate-800 rounded-3xl p-6 sm:p-10 text-left space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/30 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Quotation Request Prepared
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              {submissionResult?.method === 'formspree' && submissionResult.status === 'sent'
                ? 'Your quotation request has been submitted directly to our inbox.'
                : 'Your quotation summary is ready to send directly via WhatsApp or Email.'}
            </p>
          </div>
        </div>

        {submissionResult?.method === 'formspree' && submissionResult.status === 'sent' ? (
          <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300">
            Confirmed: Form payload delivered successfully. You may also follow up directly via WhatsApp below.
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-slate-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white">Direct Dispatch Required: </span>
              Clicking WhatsApp or Email below opens your client pre-filled with your selected service, package, and project brief so you can review and send immediately.
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={getWhatsAppQuoteUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-[#070A11] border border-[#25D366]/40 hover:border-[#25D366] transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-[#25D366]">
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp ({SITE_CONFIG.phoneDisplay})</span>
              </span>
            </div>
            <span className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-[#25D366] text-slate-950 text-center">
              Send Package Quote on WhatsApp
            </span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
              getEmailSubject()
            )}&body=${encodeURIComponent(getEmailBody())}`}
            className="p-4 rounded-2xl bg-[#070A11] border border-blue-500/40 hover:border-blue-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-blue-400 truncate">
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{SITE_CONFIG.email}</span>
              </span>
            </div>
            <span className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-blue-600 text-white text-center">
              Open Pre-Addressed Email
            </span>
          </a>
        </div>

        <div className="p-4 rounded-2xl bg-[#070A11] border border-slate-800 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-white block">
            What Happens Next?
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {NEXT_STEPS.map((st) => (
              <div key={st.step} className="text-xs space-y-1">
                <span className="text-blue-400 font-bold font-mono">Step {st.step}</span>
                <div className="font-semibold text-white">{st.title}</div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? 'Copied to Clipboard' : 'Copy Quotation Brief'}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
          >
            Edit quotation details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0D1322] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-left"
    >
      {customEstimateNote && (
        <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-slate-200 leading-relaxed">
          <strong className="text-blue-300 block mb-1">
            Imported from Quote Calculator:
          </strong>
          {customEstimateNote}
        </div>
      )}

      {/* Currency Selection */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white">Package & Currency Selection</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Active currency updates catalogue package prices automatically.
          </p>
        </div>
        <div className="inline-flex p-1 rounded-lg bg-[#070A11] border border-slate-800">
          <button
            type="button"
            onClick={() => handleCurrencyToggle('KES')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              currency === 'KES' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            KES (Kenyan Shillings)
          </button>
          <button
            type="button"
            onClick={() => handleCurrencyToggle('USD')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              currency === 'USD'
                ? 'bg-purple-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            USD (International $)
          </button>
        </div>
      </div>

      {/* Selected Service & Package */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="quote-category"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Service Category *
          </label>
          <select
            id="quote-category"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value as CatalogueCategoryId)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
          >
            {SERVICE_CATEGORIES_META.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-package"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Selected Package ({displayedPackagePrice}) *
          </label>
          <select
            id="quote-package"
            value={selectedPackageId}
            onChange={(e) => setSelectedPackageId(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
          >
            {packagesInSelectedCategory.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} ({currency === 'KES' ? pkg.price.kes.display : pkg.price.usd.display})
              </option>
            ))}
            <option value="custom-combined">Custom / Multi-Service Scope</option>
          </select>
        </div>
      </div>

      {/* Budget & Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="quote-budget"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Preferred Budget Range ({currency})
          </label>
          <select
            id="quote-budget"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
          >
            {(currency === 'KES' ? budgetOptionsKES : budgetOptionsUSD).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-timeline"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Expected Project Timeline
          </label>
          <select
            id="quote-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
          >
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-800">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="e.g. Jane Wanjiku"
            className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
              errors.contactName ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
            }`}
          />
          {errors.contactName && (
            <p className="text-xs text-red-400 mt-1">{errors.contactName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-business"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Business / Organization Name
          </label>
          <input
            id="quote-business"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Savannah Ventures Ltd"
            className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="quote-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
              errors.email ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
            }`}
          />
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-semibold text-slate-300 mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="quote-phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+254 7XX XXX XXX"
            className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
              errors.phone ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
            }`}
          />
          {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="quote-description"
          className="block text-xs font-semibold text-slate-300 mb-1.5"
        >
          Project Description & Functional Requirements *
        </label>
        <textarea
          id="quote-description"
          rows={4}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Outline your business goals, key pages or software workflows, integrations (M-Pesa, Stripe, APIs), and any reference links..."
          className={`w-full px-4 py-3 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none resize-none ${
            errors.projectDescription
              ? 'border-red-500'
              : 'border-slate-800 focus:border-blue-500'
          }`}
        />
        {errors.projectDescription && (
          <p className="text-xs text-red-400 mt-1">{errors.projectDescription}</p>
        )}
      </div>

      {/* Privacy Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-400 leading-relaxed">
            I agree to PixelCraft Digital collecting these project details to prepare a written quotation. All starting prices are subject to scope confirmation.
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-xs text-red-400 mt-1">{errors.privacyConsent}</p>
        )}
      </div>

      {/* Submit Row */}
      <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Written quotation · No obligations until scope sign-off</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Preparing Quote...' : 'Submit Quotation Request'}</span>
        </button>
      </div>
    </form>
  );
};
