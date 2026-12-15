import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_CATEGORIES_META } from '../config/pricingCatalogue';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05080F] border-t border-slate-800 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-left">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white">
                <Code2 className="w-4 h-4" />
              </span>
              <span>{SITE_CONFIG.businessName}</span>
            </Link>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {SITE_CONFIG.companyIntro.paragraph1}
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0D1322] border border-slate-800 text-slate-300 hover:text-white hover:border-[#25D366] transition-colors"
                aria-label="WhatsApp PixelCraft Digital"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="p-2 rounded-lg bg-[#0D1322] border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="Email PixelCraft Digital"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/catalogue" className="hover:text-white transition-colors">
                  Pricing Catalogue
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/international-pricing" className="hover:text-white transition-colors">
                  International Pricing (USD)
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us & Policies
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-blue-400 hover:text-blue-300 font-semibold">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Divisions Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Service Divisions
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICE_CATEGORIES_META.filter(
                (c, i, arr) => arr.findIndex((x) => x.route === c.route) === i
              ).map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.route} className="hover:text-white transition-colors">
                    {cat.id === 'hosting' || cat.id === 'domains'
                      ? 'Hosting & Domains'
                      : cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.location} · {SITE_CONFIG.serviceScope}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                {SITE_CONFIG.operatingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Note */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. All listed rates are proposed starting prices.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/about#policies" className="hover:text-slate-300 transition-colors">
              Pricing & Scope Rules
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
