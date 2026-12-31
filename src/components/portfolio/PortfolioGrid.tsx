import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Monitor, Smartphone } from 'lucide-react';
import type { PortfolioProject } from '@/types';

interface PortfolioGridProps {
  projects: PortfolioProject[];
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects }) => {
  const categories = ['All Projects', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');

  const filtered =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {categories.length > 2 && (
        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="group" aria-label="Filter projects by category">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-blue text-white'
                    : 'bg-surface-cloud text-text-primary border border-border-slate hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filtered.map((project) => {
          const hostname = project.liveUrl.replace(/^https?:\/\//, '');
          return (
            <article
              key={project.slug}
              className="flex flex-col rounded-2xl border border-border-slate bg-white p-6 shadow-xs"
            >
              <div className="rounded-2xl border border-border-slate bg-surface-cloud p-4 sm:p-5">
                <div className="rounded-xl border border-border-slate bg-white overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-2 bg-slate-100 border-b border-border-slate">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white border border-border-slate text-[11px] text-text-secondary truncate">
                      <Monitor className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{hostname}</span>
                    </div>
                    <span className="text-[10px] font-medium text-text-secondary uppercase">
                      Desktop
                    </span>
                  </div>

                  {project.screenshotDesktop ? (
                    <img
                      src={project.screenshotDesktop}
                      alt={`${project.title} desktop website screenshot`}
                      width="800"
                      height="480"
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top"
                    />
                  ) : (
                    <div className="aspect-[16/10] bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-6 text-center">
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-brand-blue text-[11px] font-semibold mb-2">
                        {project.service}
                      </span>
                      <p className="text-sm font-bold text-text-primary">{project.title}</p>
                      <p className="text-xs text-text-secondary mt-1 max-w-xs">
                        Screenshot asset pending capture — visit the live website below.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-text-secondary px-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-brand-blue" aria-hidden="true" />
                    <span>Mobile-responsive web build</span>
                  </span>
                  <span className="font-mono text-[11px]">{hostname}</span>
                </div>
              </div>

              <div className="mt-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                  <span>{project.service}</span>
                  <span className="text-text-secondary font-medium">{project.location}</span>
                </div>
                <h2 className="text-card-title text-text-primary mt-1.5">{project.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-text-secondary leading-relaxed flex-1">
                  {project.shortDescription}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-border-slate">
                  <a
                    href={`/portfolio/${project.slug}/`}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-navy hover:bg-slate-deep text-white text-sm font-semibold transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-border-slate hover:bg-surface-cloud text-text-primary text-sm font-semibold transition-colors"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
