import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Target,
  Eye,
  FileCode2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { WORK_PROCESS, FAQS } from '../data/agencyData';
import { usePageMeta } from '../hooks/usePageMeta';

export const About: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageMeta({
    title: 'About PixelCraft Digital — Nairobi Web & Software Agency',
    description:
      'Learn about PixelCraft Digital in Nairobi, Kenya: our mission, vision, values, 4-stage delivery methodology, and transparent commercial pricing rules.',
  });

  const values = [
    {
      title: 'Practical Engineering',
      description:
        'We prioritize fast load times, maintainable TypeScript/React codebases, and clean backend architecture over bloated plugins.',
    },
    {
      title: 'Transparent Commercial Pricing',
      description:
        'Every client sees baseline starting prices, third-party renewal responsibilities, and milestone schedules in writing before work begins.',
    },
    {
      title: 'Local Relevance, Global Standards',
      description:
        'From Kenyan M-Pesa Daraja integrations and .co.ke domains to international USD delivery, we support ambition across borders.',
    },
    {
      title: 'Defined Scope & Accountability',
      description:
        'Clear deliverables, structured revision rounds, and direct access to the engineers building your platform.',
    },
  ];

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-18">
        {/* Company Introduction (Exact Copy Required) */}
        <div className="max-w-3xl space-y-4 border-b border-slate-800 pb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            About PixelCraft Digital · {SITE_CONFIG.location}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {SITE_CONFIG.companyIntro.paragraph1}
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {SITE_CONFIG.companyIntro.paragraph2}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white">Our Mission</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{SITE_CONFIG.mission}</p>
          </div>

          <div className="p-8 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white">Our Vision</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{SITE_CONFIG.vision}</p>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-2.5"
              >
                <span className="text-xs font-mono font-bold text-blue-400">0{i + 1}</span>
                <h3 className="text-base font-bold text-white">{v.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Stage Process */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0D1322] border border-slate-800 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Engineering Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
              Our 4-Stage Delivery Lifecycle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {WORK_PROCESS.map((wp) => (
              <div
                key={wp.step}
                className="p-5 rounded-2xl bg-[#070A11] border border-slate-800 space-y-2"
              >
                <span className="text-lg font-bold font-mono text-blue-400">{wp.step}</span>
                <h3 className="text-sm font-bold text-white">{wp.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{wp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Business, Scope, Payment & Cancellation Rules */}
        <div id="policies" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Commercial Terms & Policies</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Business & Pricing Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SITE_CONFIG.disclosures.businessRules.map((rule) => (
              <div
                key={rule.title}
                className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-2"
              >
                <h3 className="text-sm font-bold text-white">{rule.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Configuration-Based Pricing Architecture Note */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#090D18] border border-slate-800 flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20 shrink-0 mt-0.5">
            <FileCode2 className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-white">
              Structured Configuration-Based Catalogue Management
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
              To keep this public commercial catalogue fast, secure, and free of exposed admin portals, all KES and USD package rates, deliverables, add-ons, domain fees, and agency contact details are maintained centrally in typed configuration files (<span className="font-mono text-slate-300">src/config/pricingCatalogue.ts</span> and <span className="font-mono text-slate-300">src/config/siteConfig.ts</span>).
            </p>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
              Pricing & Project Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#0D1322] border border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-blue-400' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/70 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-4">
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
          >
            <span>Request a Project Quotation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
