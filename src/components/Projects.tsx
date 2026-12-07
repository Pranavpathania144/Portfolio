import { PROJECTS, Project } from '../data/projects';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          eyebrow="Featured Project"
          title="Tableau Business Analytics Showcase"
          highlight="Business Analytics"
          subtitle="End-to-end commercial sales and profitability analysis built in Tableau."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onViewProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
