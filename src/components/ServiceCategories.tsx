import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  ShoppingCart,
  Cpu,
  Server,
  AtSign,
  TrendingUp,
  Wrench,
  Palette,
  ArrowRight,
} from 'lucide-react';
import { SERVICE_CATEGORIES_META } from '../config/pricingCatalogue';
import { CatalogueCategoryId } from '../types';

const categoryIcons: Record<CatalogueCategoryId, React.ReactNode> = {
  'web-development': <Globe className="w-5 h-5" />,
  ecommerce: <ShoppingCart className="w-5 h-5" />,
  'custom-software': <Cpu className="w-5 h-5" />,
  hosting: <Server className="w-5 h-5" />,
  domains: <AtSign className="w-5 h-5" />,
  seo: <TrendingUp className="w-5 h-5" />,
  maintenance: <Wrench className="w-5 h-5" />,
  'graphic-design': <Palette className="w-5 h-5" />,
};

interface ServiceCategoriesProps {
  activeCategory?: CatalogueCategoryId | 'all';
  onSelectCategory?: (id: CatalogueCategoryId | 'all') => void;
  mode?: 'filter' | 'cards';
  showAllOption?: boolean;
}

export const ServiceCategories: React.FC<ServiceCategoriesProps> = ({
  activeCategory = 'all',
  onSelectCategory,
  mode = 'cards',
  showAllOption = true,
}) => {
  if (mode === 'filter' && onSelectCategory) {
    return (
      <div
        role="tablist"
        aria-label="Service Category Filter"
        className="flex flex-wrap items-center gap-2"
      >
        {showAllOption && (
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-[#0B1120] border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            All Categories
          </button>
        )}

        {SERVICE_CATEGORIES_META.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-[#0B1120] border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            {cat.shortTitle}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
      {SERVICE_CATEGORIES_META.map((cat, idx) => (
        <Link
          key={cat.id}
          to={cat.route}
          className="group p-6 rounded-2xl bg-[#0D1322] border border-slate-800 hover:border-blue-500/50 transition-colors flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:text-purple-400 transition-colors">
                {categoryIcons[cat.id]}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                0{idx + 1}
              </span>
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
              {cat.title}
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {cat.tagline}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
            <span>View Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>
      ))}
    </div>
  );
};
