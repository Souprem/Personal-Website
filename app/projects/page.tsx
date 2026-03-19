'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { getAllProjects, getAllCategories } from '@/lib/projects';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const projects = getAllProjects();
  const categories = ['All', ...getAllCategories()];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 pb-8 md:pt-24 md:pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-lichen/[0.03] rounded-[55%_45%_50%_50%/45%_55%_45%_55%] blur-[80px]" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-primary/8 border border-primary/12 rounded-full mb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lichen-dim">Portfolio</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-4">
            Selected Work
          </h1>
          <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
            A collection of projects spanning web development, systems programming, and AI-powered applications.
          </p>
          <div className="divider-accent" />
        </div>
      </section>

      {/* Filter + Projects */}
      <section className="py-12 md:py-16 pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 text-sm rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-md shadow-primary/10'
                    : 'bg-card text-muted border border-border hover:border-primary/25 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group bg-card border border-border rounded-2xl p-6 transition-all duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5">
                <div className="w-8 h-[3px] bg-primary/30 rounded-full mb-5 group-hover:w-12 group-hover:bg-primary transition-all duration-500" />

                <Badge variant="primary" className="mb-3">{project.category}</Badge>

                <h2 className="font-display text-xl font-semibold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h2>

                <p className="text-muted text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-border">
                  {project.link && (
                    <a href={project.link} className="text-xs text-primary hover:text-primary-hover transition-colors flex items-center gap-1.5" target="_blank" rel="noopener noreferrer">
                      Live Demo
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} className="text-xs text-muted hover:text-foreground transition-colors flex items-center gap-1.5" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted italic font-display text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
