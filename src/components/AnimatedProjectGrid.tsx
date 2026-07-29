"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { FOCUS_ORDER, focusLabels, type FocusArea, type Project } from "@/data/projects";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function AnimatedProjectGrid({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The URL is the source of truth so deep links and soft-nav from /about both apply.
  const param = searchParams.get("focus");
  const active: FocusArea | null = FOCUS_ORDER.includes(param as FocusArea) ? (param as FocusArea) : null;

  const shown = active ? projects.filter((p) => p.focus?.includes(active)) : projects;

  const handleSelect = (key: FocusArea | null) => {
    router.replace(key ? `${pathname}?focus=${key}` : pathname, { scroll: false });
  };

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          type="button"
          onClick={() => handleSelect(null)}
          aria-pressed={active === null}
          className={`rounded-full px-4 py-2 text-sm font-body transition-colors ${
            active === null
              ? "bg-terracotta text-white"
              : "bg-white/60 text-ink-muted border border-border hover:border-border-strong"
          }`}
        >
          All
          <span className="ml-1.5 opacity-70">{projects.length}</span>
        </button>
        {FOCUS_ORDER.map((key) => {
          const count = projects.filter((p) => p.focus?.includes(key)).length;
          const isActive = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelect(key)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-sm font-body transition-colors ${
                isActive
                  ? "bg-terracotta text-white"
                  : "bg-white/60 text-ink-muted border border-border hover:border-border-strong"
              }`}
            >
              {focusLabels[key]}
              <span className="ml-1.5 opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={active ?? "all"}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {shown.map((project) => (
          <motion.div key={project.slug} variants={item} className="h-full">
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}
