import Section from "./Section";
import ProjectCard from "./ProjectCard";

export default function Projects({ projects }) {
  return (
    <Section id="projects" eyebrow="Selected work" title="Ideas, made tangible.">
      <p className="-mt-8 mb-10 max-w-2xl text-base leading-relaxed text-muted sm:-mt-10 sm:mb-14 sm:text-lg">
        A few systems I’ve designed and built—from retrieval pipelines that understand code
        structure to data and operating-system projects.
      </p>
      <div className="space-y-7">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
