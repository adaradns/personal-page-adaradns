import SectionTitle from '../atoms/SectionTitle'
import SkillCategory from '../molecules/SkillCategory'
import { skillCategories } from '../data/skills'

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="section-padding bg-white"
      aria-label="Seccion de habilidades"
    >
      <div className="container-max">
        <SectionTitle subtitle="Este es el stack tecnológico que manejo en el día a día. Elijo las herramientas según lo que necesita cada proyecto, no por moda, y si tu equipo ya trabaja con otras, me adapto sin problema. Con cualquier stack, la seguridad va de base: cuido la confidencialidad, la integridad y la disponibilidad de la información desde el diseño.">
          Con qué trabajo
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} {...category} />
          ))}
        </div>
      </div>
    </section>
  )
}
