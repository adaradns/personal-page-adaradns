import SectionTitle from '../atoms/SectionTitle'

const steps = [
  {
    title: 'Hablamos',
    text: 'Me contás qué tenés en mente y qué problema querés resolver. La primera charla no tiene costo.',
  },
  {
    title: 'Te paso una propuesta',
    text: 'Con alcance, tiempos y presupuesto por escrito, para que no haya sorpresas.',
  },
  {
    title: 'Desarrollo',
    text: 'Voy mostrando avances seguido, así podés opinar mientras se construye y no al final.',
  },
  {
    title: 'Entrega',
    text: 'Publico el proyecto, te dejo documentación y quedo disponible para ajustes.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="section-padding bg-white" aria-label="Como trabajo">
      <div className="container-max">
        <SectionTitle>Cómo trabajo</SectionTitle>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8" role="list">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <p className="font-heading font-extrabold text-brand-500 text-lg mb-1">{i + 1}.</p>
              <h3 className="font-heading font-bold text-lg text-ink mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
