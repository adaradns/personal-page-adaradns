// Cada post se arma con bloques para no tener que inyectar HTML.
// Tipos de bloque: 'p' (parrafo: `text`, o `parts` con strings y { text, href } para enlaces),'list' (items con termino y texto), 'quote', 'cta'.
export const posts = [
  {
    slug: 'ia-en-salud-quien-decide-que-datos-se-comparten',
    title: 'IA en salud: ¿quién decide qué datos se comparten?',
    date: '2026-12-31',
    excerpt:
      'Cuando una aplicación de salud le manda información a un modelo de IA, el paciente no elige qué compartir: lo elegimos quienes la diseñamos.',
    tags: ['IA', 'Privacidad', 'Salud'],
    blocks: [
      {
        type: 'p',
        parts: [
          'En abril de 2025 escribí en mi blog anterior sobre ',
          {
            text: 'curiosidades y datos impactantes de la inteligencia artificial',
            href: 'https://adaradns.hashnode.dev/curiosidades-y-datos-impactantes-sobre-la-inteligencia-artificial',
          },
          '. Uno de los puntos era la privacidad: qué pasa con lo que escribimos en un chat de IA y por qué conviene no compartir datos sensibles.',
        ],
      },
      {
        type: 'p',
        text: 'Hoy retomo esa idea desde el otro lado. Ya no como usuaria que decide qué contar, sino como arquitecta que decide qué datos salen del sistema. Porque cuando una aplicación de salud le manda información a un modelo, el paciente no está eligiendo qué compartir: lo elegimos quienes la diseñamos.',
      },
    ],
  },
  {
    slug: 'en-salud-la-seguridad-no-puede-ser-un-agregado',
    title: 'En salud, la seguridad no puede ser un agregado',
    date: '2026-12-31',
    excerpt:
      'Trabajar con datos de salud pesa distinto. Por qué parto de la seguridad por diseño antes de escribir la primera línea de código.',
    tags: ['Seguridad', 'Salud', 'Arquitectura'],
    blocks: [
      {
        type: 'p',
        parts: [
          'Trabajar con datos de salud pesa distinto. En otros sistemas, un error puede ser una molestia o una pérdida de plata. En salud, puede ser de vida o muerte. Hace un tiempo ya había escrito sobre ',
          {
            text: 'IA y privacidad',
            href: 'https://adaradns.hashnode.dev/curiosidades-y-datos-impactantes-sobre-la-inteligencia-artificial',
          },
          ', pensando en quienes la usan. En salud, esa responsabilidad es también de quienes construimos los sistemas.',
        ],
      },
      {
        type: 'p',
        text: 'Hoy la IA acelera procesos y cada vez le delegamos más decisiones. La responsabilidad, en cambio, sigue siendo nuestra. Por eso, al construir software para salud, hay tres cosas que cuido desde el principio:',
      },
      {
        type: 'list',
        items: [
          {
            term: 'Confidencialidad',
            text: 'que cada dato lo vea solo quien tiene que verlo. Una filtración daña la reputación de la organización, pero sobre todo expone la intimidad de las personas.',
          },
          {
            term: 'Integridad',
            text: 'que la información sea correcta y nadie la altere. Una alergia mal cargada o una dosis equivocada pueden terminar en una mala decisión médica.',
          },
          {
            term: 'Disponibilidad',
            text: 'que el sistema responda cuando se lo necesita. Una emergencia no puede esperar.',
          },
        ],
      },
      {
        type: 'p',
        text: 'La IA también les facilita el trabajo a los atacantes, que hoy pueden encontrar vulnerabilidades y armar exploits mucho más rápido. Dejar la seguridad para el final nunca fue buena idea, y ahora lo es menos.',
      },
      {
        type: 'p',
        text: 'Por eso parto de la seguridad por diseño: definir quién accede a qué, qué queda registrado y qué pasa si algo falla antes de escribir la primera línea de código. Cada pieza de la arquitectura tiene que encajar con ese criterio.',
      },
      {
        type: 'quote',
        text: 'Porque detrás de cada registro hay una persona.',
      },
      {
        type: 'cta',
        text: '¿Tenés un proyecto de salud o un sistema que querés revisar?',
        linkLabel: 'Contame',
        href: '/#contacto',
      },
    ],
  },
]

export function getPost(slug) {
  return posts.find((post) => post.slug === slug)
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
