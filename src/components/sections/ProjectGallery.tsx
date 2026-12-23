"use client";

import { useState } from "react";
import type { Project } from "@/content/home";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

type Filter = "Alle" | Project["category"];
const filters: Filter[] = ["Alle", "Innen", "Außen", "Gewerbe"];

/** Bento-Raster: In der Ansicht „Alle“ ist das erste Projekt groß, gefiltert einheitlich. */
const bento = ["sm:col-span-2 lg:row-span-2", "", "", "", "", "sm:col-span-2 lg:col-span-1"];

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("Alle");
  const visible = filter === "Alle" ? projects : projects.filter((p) => p.category === filter);
  const isAll = filter === "Alle";

  return (
    <>
      <div role="group" aria-label="Projekte filtern" className="mt-10 flex flex-wrap gap-2">
        {filters.map((item) => {
          const count =
            item === "Alle" ? projects.length : projects.filter((p) => p.category === item).length;
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-200",
                active
                  ? "bg-navy-900 text-white"
                  : "bg-white text-navy-800 ring-1 ring-sand-200 hover:ring-navy-800/30",
              )}
            >
              {item}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs",
                  active ? "bg-orange-500 text-navy-900" : "bg-sand-100 text-slate-600",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} Projekte angezeigt
      </p>

      <ul className="mt-8 grid auto-rows-[18rem] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[19rem]">
        {visible.map((project, index) => (
          <li
            key={project.title}
            className={cn(
              "animate-[fade-in_0.5s_var(--ease-soft)_both] motion-reduce:animate-none",
              isAll && bento[index],
            )}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <ProjectCard project={project} featured={isAll && index === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}
