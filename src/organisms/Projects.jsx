import SectionTitle from '../atoms/SectionTitle'
import ProjectCard from '../molecules/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="section-padding bg-white"
      aria-label="Seccion de proyectos destacados"
    >
      <div className="container-max">
        <SectionTitle>Proyectos</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
