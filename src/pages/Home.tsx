import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Zap,
  ShieldCheck,
  CreditCard,
  Cpu,
  Globe2,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServiceCategories } from '../components/ServiceCategories';
import { PricingCard } from '../components/PricingCard';
import { CurrencySwitcher } from '../components/CurrencySwitcher';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { ProjectModal } from '../components/ProjectModal';
import { PRICING_PACKAGES } from '../config/pricingCatalogue';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  PORTFOLIO_PROJECTS,
  WORK_PROCESS,
  AGENCY_BENEFITS,
} from '../data/agencyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PortfolioProject } from '../types';

export const Home: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  usePageMeta({
    title: 'PixelCraft Digital — Service Price Catalogue & Web Agency Nairobi',
    description:
      'Transparent KES & USD pricing for websites, e-commerce with M-Pesa, custom software, hosting, SEO, and branding by PixelCraft Digital in Nairobi, Kenya.',
  });

  // Curated flagship packages across core categories
  const featuredPackageIds = [
    'starter-website',
    'business-website',
    'professional-ecommerce',
    'inventory-management-system',
  ];
  const featuredPackages = PRICING_PACKAGES.filter((p) =>
    featuredPackageIds.includes(p.id)
  );

  return (
    <div className="w-full">
      {/* 1. Commercial Agency Hero */}
      <HeroSection />

      {/* 2. All 8 Service Divisions Directory */}
      <section className="py-20 bg-[#090D18] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Service Divisions
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
                Complete Digital Solutions Catalogue
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                Select any division below to compare starting packages, deliverables, and support limits in Kenyan Shillings (KES) or US Dollars (USD).
              </p>
            </div>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 shrink-0"
            >
              <span>Open Complete Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ServiceCategories mode="cards" />
        </div>
      </section>

      {/* 3. Flagship Pricing Preview + Live Currency Toggle */}
      <section className="py-20 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                Popular Starting Packages
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
                Compare Core Packages at a Glance
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-xl">
                {SITE_CONFIG.disclosures.startingPriceNotice}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <CurrencySwitcher />
              <Link
                to="/international-pricing"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 whitespace-nowrap"
              >
                <Globe2 className="w-4 h-4" />
                <span>International USD Catalogue</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPackages.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>
              Looking for Hosting, Domains, SEO Retainers, Maintenance, or Graphic Design?
            </span>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-blue-400 transition-colors"
            >
              <span>View All 29 Packages & Add-ons</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Interactive Multi-Service Quote Calculator */}
      <section className="py-20 bg-[#090D18] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteCalculator />
        </div>
      </section>

      {/* 5. Proof of Work / Client Portfolio */}
      <section className="py-20 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Proof of Work
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
                Delivered Digital Platforms
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-xl">
                Production websites and software engineered for East African and international organizations.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 shrink-0"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PORTFOLIO_PROJECTS.slice(0, 2).map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl bg-[#0D1322] border border-slate-800 overflow-hidden hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div
                  className="relative h-64 w-full bg-slate-900 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1322] via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-blue-400">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-mono text-[11px]"
                        >
                          <span>{project.liveUrl.replace('https://', '')}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white mt-2">{project.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="mt-3 text-[11px] text-slate-500">
                      {project.technologies.join(' · ')}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-white hover:text-blue-400 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      to={`/quote?category=web-development`}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Request Similar Build
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why PixelCraft & 4-Stage Process */}
      <section className="py-20 bg-[#090D18] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGENCY_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                  {idx === 0 && <Zap className="w-5 h-5" />}
                  {idx === 1 && <CreditCard className="w-5 h-5" />}
                  {idx === 2 && <Cpu className="w-5 h-5" />}
                  {idx === 3 && <ShieldCheck className="w-5 h-5" />}
                </div>
                <h3 className="text-base font-bold text-white">{benefit.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Delivery Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                How Projects Move From Quote to Launch
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {WORK_PROCESS.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-2.5"
                >
                  <span className="text-xl font-black font-mono tabular-nums text-blue-400">
                    {step.step}
                  </span>
                  <h3 className="text-sm font-bold text-white">{step.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#131F3F] via-[#0D1322] to-[#1A1230] border border-blue-500/30 p-8 sm:p-14 text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Ready for a Fixed Written Quotation?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Select a package from our KES or USD catalogue or tell us about your custom requirements. Our Nairobi team responds with clear milestones and deliverables.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/quote"
                className="px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
              >
                Request a Quotation
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-[#070A11] hover:bg-slate-900 border border-slate-700 transition-colors"
              >
                Contact Our Nairobi Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};
