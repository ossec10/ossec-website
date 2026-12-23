import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { archive, projects } from "../data/projects";
import PageHeader from "./PageHeader";

const details = [
  ["Objectives", "objectives"],
  ["Utility", "utility"],
  ["Learning outcomes", "learn"],
];

const muted = "text-[#122150]/70 dark:text-white/65";

const ProjectCard = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = `project-${project.number}`;

  return (
    <article className="rounded-[1.5rem] border border-[#122150]/10 bg-white/75 backdrop-blur-xl transition-colors duration-300 hover:border-[#2A7999]/40 dark:border-white/10 dark:bg-white/[0.04]">
      {/* The title is the button, and its click area covers the whole row. */}
      <div className="relative grid gap-4 p-5 sm:p-7 lg:grid-cols-[1.15fr_1fr_auto] lg:items-center lg:gap-10">
        <div className="max-lg:pr-14">
          <h2 className="text-xl font-semibold leading-snug tracking-[-0.025em] sm:text-2xl">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={detailsId}
              onClick={() => setIsOpen((current) => !current)}
              className="text-left after:absolute after:inset-0 after:rounded-[1.5rem] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand"
            >
              {project.title}
            </button>
          </h2>
          <p className={`mt-2 text-[15px] leading-7 ${muted}`}>
            {project.goal}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#122150]/10 bg-[#122150]/[0.04] px-3 py-1.5 text-[13px] font-medium text-[#122150]/80 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/75"
            >
              {tag}
            </li>
          ))}
        </ul>

        <span className="flex size-10 items-center justify-center rounded-full bg-[#122150]/6 text-brand dark:bg-white/8 max-lg:absolute max-lg:right-5 max-lg:top-5 sm:max-lg:right-7 sm:max-lg:top-7">
          <ChevronDown
            size={19}
            aria-hidden="true"
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </span>
      </div>

      <div
        id={detailsId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <dl className="mx-5 grid gap-6 border-t border-[#122150]/10 py-6 dark:border-white/10 sm:mx-7 md:grid-cols-3 md:gap-10">
            {details.map(([label, key]) => (
              <div key={key}>
                <dt className="font-semibold">{label}</dt>
                <dd className={`mt-2 text-[15px] leading-7 ${muted}`}>
                  {project[key]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
};

const ProjectsPage = () => (
  <main className="relative z-10 min-h-screen px-4 pb-20 pt-28 text-[#122150] dark:text-white sm:px-6 sm:pt-32 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Project portfolio">
        Explore six hands-on projects across defensive security, web
        development, digital forensics, and computer systems.
      </PageHeader>

      <section aria-label="Projects" className="space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </section>

      <p className={`mt-6 max-w-4xl text-[15px] leading-7 ${muted}`}>
        Across the portfolio, you practise turning a problem into a working
        tool, handling evidence responsibly, testing expected and edge cases,
        documenting limitations, collaborating with Git, and explaining results
        clearly. Use only approved samples, systems, and isolated labs.
      </p>

      <section aria-labelledby="archive-title" className="mt-16 sm:mt-20">
        <h2
          id="archive-title"
          className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
        >
          Built and explored by OSSEC
        </h2>
        <div className="mt-7 grid gap-8 md:grid-cols-3">
          {archive.map((category) => (
            <div key={category.id}>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                {category.name}
              </h3>
              <ul className="mt-3 divide-y divide-[#122150]/10 border-y border-[#122150]/10 dark:divide-white/10 dark:border-white/10">
                {category.projects.map((project) => (
                  <li
                    key={project.id}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-[15px]"
                  >
                    <span>{project.name}</span>
                    <span className={`shrink-0 text-sm ${muted}`}>
                      {project.type}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  </main>
);

export default ProjectsPage;
