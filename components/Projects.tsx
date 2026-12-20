"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  projects,
  projectCategoryFilters,
  projectReleaseGroups,
  type Project,
  type ProjectCategoryFilter,
  type ProjectReleaseGroup,
} from "@/data/projects";
import { SectionHeading } from "./SmoothReveal";
import { ProjectCard } from "./ProjectCard";
import { ProjectQuickModal } from "./ProjectQuickModal";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>("All");
  const [activeGroup, setActiveGroup] = useState<ProjectReleaseGroup>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesGroup =
        activeGroup === "All" || project.releaseGroup === activeGroup;
      const matchesCategory =
        activeCategory === "All" ||
        project.filterCategories.includes(activeCategory);
      return matchesGroup && matchesCategory;
    });
  }, [activeCategory, activeGroup]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 border-t border-line bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Projects & Products"
            title="Real Builds, Published Tools & Working Demos."
            description="Filter by domain or release status — watch YouTube demos directly inside the portfolio without leaving the page."
          />

          {/* Release Status Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface-soft p-1.5"
          >
            {projectReleaseGroups.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-white text-ink shadow-sm border border-line"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Domain Category Filter Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {projectCategoryFilters.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                  active
                    ? "border-accent-primary/45 bg-accent-soft text-accent-primary font-medium"
                    : "border-line bg-white text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onPlayDemo={setSelectedProject}
              />
            ))}
          </motion.div>
        ) : (
          <div className="mt-10 rounded-3xl border border-line bg-surface-soft p-12 text-center">
            <p className="text-sm text-ink-muted">
              No projects match both <strong>{activeGroup}</strong> and{" "}
              <strong>{activeCategory}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setActiveGroup("All");
              }}
              className="mt-4 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white hover:bg-accent-primary transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Embedded YouTube Demo / Quick Details Modal */}
      <ProjectQuickModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
