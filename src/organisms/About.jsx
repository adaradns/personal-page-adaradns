import SectionTitle from '../atoms/SectionTitle'

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden section-padding bg-slate-50"
      aria-label="Seccion sobre mi"
    >
      {/* Fondo decorativo suave */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-brand-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div className="about-dots absolute top-12 right-8 w-56 h-40 hidden md:block" aria-hidden="true" />

      <div className="relative container-max">
        <SectionTitle>Sobre mí</SectionTitle>

        <div className="space-y-5 text-lg leading-relaxed text-slate-600">
          <p>
            La tecnología me apasiona desde siempre, y hace más de 9 años que me dedico
            profesionalmente al desarrollo de software. Pasé por equipos y proyectos muy distintos,
            y en cada uno aprendí algo nuevo sobre cómo construir sistemas que funcionen bien hoy
            y sigan funcionando cuando crecen.
          </p>
          <p>
            Esa experiencia es la que me trajo a mi rol actual como Arquitecta de Software, donde
            mi trabajo es entender bien el problema antes de escribir la primera línea de código.
          </p>
          <p>
            Como me encanta aprender, tambien me gusta mucho trasmitir mis conocimientos,
            siento que aprendo mucho haciendolo y que de alguna manera aporto a otra persona,
            asi que tambien soy profe cuando me surge la posibilidad, y como descubri esto de
            que me gusta mucho mostrar lo que se e interactuar desde noviembre del 2025 soy
            creadora de contenido en el canal de YouTube{' '}
            <a
              href="https://youtube.com/@codeaseguro"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600"
            >
              Codea Seguro
            </a>
            , y eso me encanta.
          </p>
        </div>
      </div>
    </section>
  )
}
