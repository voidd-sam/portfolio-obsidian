import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const ProjectSection = () => {
  const pinnedProject = projects.find((p) => p.pinned);
  const otherProjects = projects.filter((p) => p.name !== pinnedProject?.name);
  const sortedOthers = [...otherProjects].reverse(); // newest first
  const recentProjects = sortedOthers.slice(0, 3);
  const displayProjects = pinnedProject
    ? [pinnedProject, ...recentProjects]
    : recentProjects.slice(0, 4);
  const newestProjectName = sortedOthers[0]?.name;

  return (
    <section id="projects" className="w-full space-y-6">
      <p className="section-title">Projects</p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
        {displayProjects.map((project) => (
          <ProjectCard
            key={project.name}
            {...project}
            isNew={!project.pinned && project.name === newestProjectName}
          />
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <Link to="/projects" className="btn-glass !px-5 !py-3 !text-[13px]">
          View all Projects ({projects.length})
          <ChevronRight className="nudge-right" size={14} strokeWidth={2.25} />
        </Link>
      </div>
    </section>
  );
};

export default ProjectSection;
