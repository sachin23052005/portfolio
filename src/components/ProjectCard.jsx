import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import ProjectSimulation from "./ProjectSimulation";
import { Reveal } from "./Section";

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <Reveal
      as="article"
      className="overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_18px_55px_rgba(0,0,0,0.07)] dark:hover:shadow-[0_18px_55px_rgba(0,0,0,0.3)]"
    >
      {project.featured && (
        <div className="relative overflow-hidden bg-[#101820] px-6 py-7 text-white sm:px-9 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Featured build
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/70">
                {project.category}
              </span>
            </div>
            <ol
              aria-label="GraphWeave workflow"
              className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center"
            >
              {project.pipeline.map((step, stepIndex) => (
                <li key={step} className="contents">
                  <div className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="font-mono text-[10px] text-cyan-200/70">
                      0{stepIndex + 1}
                    </span>
                    <span className="text-sm font-medium text-white/90">{step}</span>
                  </div>
                  {stepIndex < project.pipeline.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      size={15}
                      className="hidden text-cyan-200/60 sm:block"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <div className="p-6 sm:p-9">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted">
            {String(index + 1).padStart(2, "0")} <span className="mx-1.5">/</span>{" "}
            {project.category || "Selected project"}
          </p>
          {project.outcome && (
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-800 dark:text-cyan-200">
              Evaluation result
            </span>
          )}
        </div>

        <div
          className={
            project.visual
              ? "grid gap-7 md:grid-cols-[1fr_0.9fr] md:items-center"
              : project.outcome
                ? "grid gap-7 md:grid-cols-[1fr_220px] md:items-start"
                : ""
          }
        >
          <div>
            <h3 className="max-w-3xl text-xl font-semibold leading-snug tracking-tight text-fg sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
              {project.description}
            </p>
            {project.outcome && project.visual && (
              <aside
                aria-label="Project evaluation result"
                className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl border border-line bg-bg px-4 py-3"
              >
                <span className="font-mono text-xl font-semibold tracking-tight text-fg">
                  {project.outcome.value}
                </span>
                <span className="text-xs font-medium text-muted">{project.outcome.label}</span>
                <span className="w-full border-t border-line pt-2 text-[11px] text-muted">
                  {project.outcome.detail}
                </span>
              </aside>
            )}
          </div>
          {project.visual && <ProjectSimulation type={project.visual} />}
          {project.outcome && !project.visual && (
            <aside
              aria-label="Project evaluation result"
              className="rounded-2xl border border-line bg-bg p-5 md:text-right"
            >
              <p className="font-mono text-3xl font-semibold tracking-tight text-fg">
                {project.outcome.value}
              </p>
              <p className="mt-1 text-xs font-medium text-muted">{project.outcome.label}</p>
              <p className="mt-3 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
                {project.outcome.detail}
              </p>
            </aside>
          )}
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-lg border border-line bg-bg px-2.5 py-1.5 font-mono text-[11px] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="expand" data-open={open}>
          <div id={panelId} aria-hidden={!open} inert={!open}>
            <ul className="mt-7 space-y-3 border-t border-line pt-6">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-70"
          >
            {open ? "Hide technical details" : "Explore technical details"}
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-80"
          >
            <GithubIcon size={16} />
            View source
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
