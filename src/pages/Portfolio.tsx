import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';
import { ProjectModal } from '../components/ProjectModal';
import { usePageMeta } from '../hooks/usePageMeta';
import { PortfolioProject, ServiceCategory } from '../types';

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  usePageMeta({
    title: 'Portfolio & Proof of Work — PixelCraft Digital',
    description:
      'Explore live production work delivered by PixelCraft Digital including Jungle Lane Safaris (junglelanesafaris.co.ke), e-commerce builds, and custom booking portals.',
  });

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'business-website', label: 'Business Websites' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'web-application', label: 'Web Applications' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="w-full py-12 md:py-18 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Proof of Work
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Delivered Digital Platforms
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Production websites, M-Pesa e-commerce implementations, and booking applications engineered for Kenyan and global organizations.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-800">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id as 'all' | ServiceCategory)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-[#0D1322] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-[#0D1322] border border-slate-800 overflow-hidden hover:border-slate-700 transition-colors flex flex-col justify-between"
            >
              <div
                className="relative h-64 sm:h-72 w-full bg-slate-900 overflow-hidden cursor-pointer"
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

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-blue-400">
                        {project.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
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

                  <h2 className="text-2xl font-bold text-white mt-2">{project.title}</h2>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-1.5">
                    {project.deliverables.slice(0, 3).map((deliv, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 text-[11px] font-mono text-slate-500">
                    {project.technologies.join(' · ')}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-white hover:text-blue-400 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <Link
                    to="/catalogue"
                    className="text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Compare Packages
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};
