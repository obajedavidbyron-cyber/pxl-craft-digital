import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Info,
  ArrowRight,
  Copy,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_CATEGORIES_META } from '../config/pricingCatalogue';
import { NEXT_STEPS } from '../data/agencyData';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { submitInquiryForm, FormSubmissionResult } from '../utils/formSubmit';
import { usePageMeta } from '../hooks/usePageMeta';

export const Contact: React.FC = () => {
  usePageMeta({
    title: 'Contact Us — PixelCraft Digital (Nairobi, Kenya)',
    description:
      'Contact PixelCraft Digital in Nairobi via WhatsApp (0740 561 931), email (pxlcraftdigital@gmail.com), or book a project consultation.',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'web-development',
    inquiryType: 'consultation' as 'consultation' | 'general' | 'custom-quote',
    message: '',
    preferredContact: 'whatsapp' as 'whatsapp' | 'email' | 'phone',
    privacyConsent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<FormSubmissionResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const getServiceTitle = (id: string) => {
    return SERVICE_CATEGORIES_META.find((s) => s.id === id)?.title || id;
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a valid phone or WhatsApp number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please describe your inquiry (minimum 10 characters).';
    }
    if (!formData.privacyConsent) {
      errs.privacyConsent = 'Please confirm consent to submit your inquiry.';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    const payload = {
      formType:
        formData.inquiryType === 'consultation'
          ? 'Consultation Request'
          : formData.inquiryType === 'custom-quote'
          ? 'Custom Quotation Inquiry'
          : 'General Contact Inquiry',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: getServiceTitle(formData.service),
      preferredContact: formData.preferredContact,
      message: formData.message,
    };

    const res = await submitInquiryForm(payload);
    setSubmissionResult(res);
    setSubmitting(false);
    setIsSubmitted(true);
  };

  const getWhatsAppMessageDraft = () => {
    const label =
      formData.inquiryType === 'consultation'
        ? 'CONSULTATION REQUEST'
        : formData.inquiryType === 'custom-quote'
        ? 'CUSTOM QUOTATION INQUIRY'
        : 'GENERAL INQUIRY';
    return `*PIXELCRAFT DIGITAL — ${label}*\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Service:* ${getServiceTitle(
      formData.service
    )}\n*Message:* ${formData.message}`;
  };

  const getEmailSubject = () => {
    return `${
      formData.inquiryType === 'consultation' ? 'Consultation' : 'Project Inquiry'
    }: ${formData.name} - ${getServiceTitle(formData.service)}`;
  };

  const getEmailBody = () => {
    return `Hello PixelCraft Digital,\n\nInquiry Type: ${formData.inquiryType}\nName: ${formData.name}\nEmail: ${formData.email}\nPhone/WhatsApp: ${formData.phone}\nService Area: ${getServiceTitle(
      formData.service
    )}\nPreferred Channel: ${formData.preferredContact}\n\nMessage:\n${formData.message}\n\n---\nSent via PixelCraft Digital Contact Desk`;
  };

  const copySummary = () => {
    navigator.clipboard.writeText(getEmailBody());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-3 border-b border-slate-800 pb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Contact Us · {SITE_CONFIG.location}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Consult With Our Team
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Reach out directly via WhatsApp, email, or schedule a technical consultation for websites, e-commerce systems, custom software, or ongoing retainers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-4">
              <h2 className="text-base font-bold text-white">Direct Contact Channels</h2>

              {/* WhatsApp */}
              <div className="p-4 rounded-xl bg-[#070A11] border border-slate-800 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#25D366]/15 text-[#25D366] shrink-0">
                  <MessageCircle className="w-5 h-5 fill-current" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-slate-400">WhatsApp Business Line</div>
                  <div className="text-sm font-bold text-white font-mono tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                  <WhatsAppButton inline={true} text="Start WhatsApp Chat" />
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-xl bg-[#070A11] border border-slate-800 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-blue-600/15 text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">Official Business Email</div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm font-bold text-white hover:text-blue-400 font-mono truncate block mt-0.5"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="text-[11px] text-slate-400 mt-1">
                    For RFPs, written scopes, and official proposals
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-xl bg-[#070A11] border border-slate-800 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-purple-600/15 text-purple-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Direct Call</div>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-sm font-bold text-white hover:text-blue-400 font-mono tabular-nums mt-0.5 block"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Location & Hours */}
              <div className="p-4 rounded-xl bg-[#070A11] border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
                <p className="text-slate-400">{SITE_CONFIG.serviceScope}</p>
                <div className="flex items-center gap-2 text-slate-300 pt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{SITE_CONFIG.operatingHours}</span>
                </div>
              </div>
            </div>

            {/* Request Custom Quote Shortcut */}
            <div className="p-6 rounded-2xl bg-[#0D1322] border border-blue-500/30 space-y-3">
              <h3 className="text-sm font-bold text-white">Need an Itemized Package Quote?</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Use our dedicated quotation builder to pre-select packages from the KES or USD pricing catalogue.
              </p>
              <Link
                to="/quote"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300"
              >
                <span>Open Quotation Request Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Consultation & Contact Form */}
          <div className="lg:col-span-7 bg-[#0D1322] border border-slate-800 p-6 sm:p-10 rounded-3xl">
            {isSubmitted ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/30 shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Inquiry Ready</h2>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {submissionResult?.method === 'formspree' && submissionResult.status === 'sent'
                        ? 'Submitted directly via our form endpoint.'
                        : 'Compiled cleanly and ready to dispatch via WhatsApp or Email.'}
                    </p>
                  </div>
                </div>

                {!(submissionResult?.method === 'formspree' && submissionResult.status === 'sent') && (
                  <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-slate-300 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>
                      Click WhatsApp or Email below to open your client pre-filled with this message, then review and hit send.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                      getWhatsAppMessageDraft()
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#070A11] border border-[#25D366]/40 hover:border-[#25D366] flex flex-col justify-between gap-3"
                  >
                    <span className="text-xs font-bold text-[#25D366] flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>WhatsApp ({SITE_CONFIG.phoneDisplay})</span>
                    </span>
                    <span className="w-full py-2.5 rounded-xl bg-[#25D366] text-slate-950 text-xs font-bold text-center">
                      Send on WhatsApp
                    </span>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      getEmailSubject()
                    )}&body=${encodeURIComponent(getEmailBody())}`}
                    className="p-4 rounded-2xl bg-[#070A11] border border-blue-500/40 hover:border-blue-500 flex flex-col justify-between gap-3"
                  >
                    <span className="text-xs font-bold text-blue-400 flex items-center gap-2 truncate">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="truncate">{SITE_CONFIG.email}</span>
                    </span>
                    <span className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold text-center">
                      Send via Email Client
                    </span>
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-[#070A11] border border-slate-800 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-white block">
                    Next Steps
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {NEXT_STEPS.map((st) => (
                      <div key={st.step} className="text-xs space-y-1">
                        <span className="text-blue-400 font-bold font-mono">Step {st.step}</span>
                        <div className="font-semibold text-white">{st.title}</div>
                        <p className="text-[11px] text-slate-400">{st.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={copySummary}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Request a Consultation or Send a Message
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Select an inquiry type and share your details below.
                  </p>
                </div>

                {/* Inquiry Purpose Selector */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-slate-300">
                    Inquiry Purpose
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'consultation', label: 'Request Consultation' },
                      { id: 'custom-quote', label: 'Custom Quotation' },
                      { id: 'general', label: 'General Question' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            inquiryType: opt.id as 'consultation' | 'general' | 'custom-quote',
                          })
                        }
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          formData.inquiryType === opt.id
                            ? 'bg-blue-600 border-blue-500 text-white'
                            : 'bg-[#070A11] border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. David Mwangi"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
                        errors.name ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="david@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+254 7XX XXX XXX"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Service Division
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
                    >
                      {SERVICE_CATEGORIES_META.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Project Summary or Questions *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project scope, business goals, or preferred consultation date..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#070A11] border text-white text-sm placeholder-slate-500 focus:outline-none resize-none ${
                      errors.message ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.privacyConsent}
                      onChange={(e) =>
                        setFormData({ ...formData, privacyConsent: e.target.checked })
                      }
                      className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-xs text-slate-400 leading-relaxed">
                      I consent to PixelCraft Digital collecting my contact details to respond to this inquiry.
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p className="text-xs text-red-400 mt-1">{errors.privacyConsent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Preparing Message...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
