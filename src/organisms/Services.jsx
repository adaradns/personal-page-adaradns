import SectionTitle from '../atoms/SectionTitle'

const services = [
  {
    title: 'Arquitectura de software',
    text: 'Diseño cómo se organiza tu sistema: qué piezas tiene, cómo se comunican y dónde vive cada dato. La idea es que se pueda mantener y crecer sin tener que rehacerlo a los dos años.',
  },
  {
    title: 'Desarrollo web',
    text: 'Armo aplicaciones completas, de punta a punta. Trabajo con React y Next.js del lado del front, y con Node.js o Java del lado del back.',
  },
  {
    title: 'Infraestructura y despliegue',
    text: 'Dejo tu proyecto andando donde más te convenga: un VPS, un hosting tradicional o la nube (Google Cloud, Docker, Kubernetes). Me ocupo del dominio, el servidor y un circuito de publicación automático, para que subir un cambio no sea un evento.',
  },
  {
    title: 'Integraciones con IA',
    text: 'Si querés sumar un modelo de lenguaje a tu producto o automatizar tareas de tu equipo, lo vemos juntos. También desarrollo soluciones agénticas: agentes de IA que usan tus herramientas y sistemas para resolver tareas completas por su cuenta.',
  },
  {
    title: 'Proyectos de salud',
    text: 'Trabajé en varios sistemas del área. Sé lo que pesa la privacidad de los datos y la necesidad de que todo funcione siempre.',
  },
  {
    title: 'Revisión técnica',
    text: 'Si ya tenés un sistema y no sabés bien en qué estado está, lo reviso, te cuento qué encontré y qué haría primero.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="section-padding bg-slate-50" aria-label="Servicios">
      <div className="container-max">
        <SectionTitle>Qué hago</SectionTitle>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16" role="list">
          {services.map(({ title, text }) => (
            <li key={title} className="border-t border-slate-200 py-7">
              <h3 className="font-heading font-bold text-xl text-ink mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
