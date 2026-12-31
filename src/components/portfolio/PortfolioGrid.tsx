import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PortfolioProject } from '@/types';
import { ProjectDevicePreview } from './ProjectDevicePreview';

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
        <div
          className="flex flex-wrap items-center gap-2.5 mb-10"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-graphite text-white'
                    : 'bg-white/80 text-graphite border border-border-corporate hover:bg-cloud-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-14">
        {filtered.map((project, idx) => (
          <article
            key={project.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <ProjectDevicePreview
                title={project.title}
                liveUrl={project.liveUrl}
                screenshotDesktop={project.screenshotDesktop ?? ''}
                screenshotDesktopFull={project.screenshotDesktopFull}
                screenshotMobile={project.screenshotMobile ?? ''}
              />
            </div>

            <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-text">
                <span className="text-brand-violet font-semibold">{project.category}</span>
                <span>•</span>
                <span>{project.location}</span>
              </div>
              <h2 className="text-2xl sm:text-[26px] font-semibold text-graphite">
                {project.title}
              </h2>
              <p className="text-sm text-brand-violet font-medium">{project.service}</p>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`/portfolio/${project.slug}/`}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-graphite hover:bg-graphite-secondary text-white text-sm font-medium transition-colors"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-lg border border-[#D0D5DD] hover:border-graphite-secondary bg-white/80 text-graphite text-sm font-medium transition-colors"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
