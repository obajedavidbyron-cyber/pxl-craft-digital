import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Catalogue } from './pages/Catalogue';
import { CategoryPage } from './pages/CategoryPage';
import { InternationalPricing } from './pages/InternationalPricing';
import { Portfolio } from './pages/Portfolio';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Quote } from './pages/Quote';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <CurrencyProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#070A11] text-[#F8FAFC]">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/catalogue" element={<Catalogue />} />
              <Route path="/pricing" element={<Catalogue />} />

              {/* Dedicated Service Division Pages */}
              <Route
                path="/services/web-development"
                element={<CategoryPage categoryId="web-development" />}
              />
              <Route
                path="/services/ecommerce"
                element={<CategoryPage categoryId="ecommerce" />}
              />
              <Route
                path="/services/custom-software"
                element={<CategoryPage categoryId="custom-software" />}
              />
              <Route
                path="/services/hosting-domains"
                element={<CategoryPage categoryId="hosting" includeDomains={true} />}
              />
              <Route
                path="/services/seo-marketing"
                element={<CategoryPage categoryId="seo" />}
              />
              <Route
                path="/services/maintenance"
                element={<CategoryPage categoryId="maintenance" />}
              />
              <Route
                path="/services/graphic-design"
                element={<CategoryPage categoryId="graphic-design" />}
              />

              {/* Dedicated International Pricing & Core Pages */}
              <Route path="/international-pricing" element={<InternationalPricing />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          <Footer />
          <WhatsAppButton />
        </div>
      </BrowserRouter>
    </CurrencyProvider>
  );
}
