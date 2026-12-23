import Image from "next/image";
import type { Project } from "@/content/home";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

type ProjectCardProps = { project: Project; featured?: boolean; className?: string };

export function ProjectCard({ project, featured = false, className }: ProjectCardProps) {
  return (
    <figure
      className={cn(
        "group relative isolate h-full overflow-hidden rounded-3xl bg-navy-800 shadow-card",
        className,
      )}
    >
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={
          featured
            ? "(min-width: 1024px) 800px, 100vw"
            : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        }
        className="-z-10 object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.06]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/25 to-transparent transition-opacity duration-500 group-hover:from-navy-950/95"
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-navy-900">
          {project.category}
        </span>
        <span className="rounded-full bg-navy-950/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          Beispielprojekt
        </span>
      </div>

      <figcaption className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-1">
        <p
          className={cn(
            "font-display font-bold text-balance text-white",
            featured ? "text-2xl lg:text-3xl" : "text-lg",
          )}
        >
          {project.title}
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-navy-100">
          <Icon name="map-pin" className="size-4 text-orange-400" />
          {project.location}
        </p>
      </figcaption>
    </figure>
  );
}
