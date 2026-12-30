import Button from '../atoms/Button'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="pt-32 pb-20 md:pt-40 md:pb-24 px-4 md:px-8 bg-white"
      aria-label="Seccion de inicio"
    >
      <div className="container-max grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-14 items-center">
        <div>
          <p className="inline-block rounded-full bg-brand-200 px-3.5 py-1 text-sm font-bold text-brand-900 mb-6">
            Arquitecta de Software
          </p>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.1] text-ink text-balance mb-6">
            Soluciones a medida, bien pensadas desde la base
          </h1>

          <p className="text-lg text-slate-600 max-w-xl mb-4">
            Soy Adara. Hace más de 9 años que desarrollo software y hoy trabajo como
            arquitecta. Si tenés un producto para construir o un sistema que ya no da más, puedo
            ayudarte a encararlo con una base que aguante el crecimiento.
          </p>
          <p className="text-lg text-slate-600 max-w-xl mb-8">
            Trabajé en varios proyectos del sector salud, así que conozco bien lo que implica
            manejar datos sensibles y sistemas que no pueden fallar.
          </p>

          <div className="flex flex-wrap gap-3 items-center">
            <Button href="#contacto" variant="primary" size="lg">
              Contame tu proyecto
            </Button>
            <Button href="#servicios" variant="secondary" size="lg">
              Qué hago
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end pt-10 lg:pt-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            {/* Patron de puntos */}
            <div className="hero-dots absolute -top-6 -left-10 w-32 h-32" aria-hidden="true" />
            {/* Anillo decorativo desplazado */}
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-full border-2 border-brand-200"
              aria-hidden="true"
            />
            {/* Circulo celeste */}
            <div
              className="absolute inset-0 rounded-full bg-linear-to-br from-brand-200 via-brand-300 to-brand-500 shadow-lift"
              aria-hidden="true"
            />
            {/* La foto se recorta con la curva inferior del circulo y la cabeza sobresale arriba */}
            <div className="absolute inset-x-0 bottom-0 h-[135%] overflow-hidden rounded-b-full">
              <img
                src="/adara-hero.webp"
                alt="Foto de Adara"
                width="800"
                height="800"
                fetchPriority="high"
                className="absolute bottom-0 left-1/2 w-[125%] max-w-none -translate-x-1/2 grayscale contrast-105 drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
