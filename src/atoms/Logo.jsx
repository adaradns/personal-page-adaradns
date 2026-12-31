// Isotipo: circulo con una linea de pulso que forma la "A".
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="3 3 52 52" className={className} aria-hidden="true">
      <circle cx="29" cy="29" r="26" fill="#38b0e3" />
      <g fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 36 H17 L29 13 L41 36 H51" />
        <path d="M22.5 27 H35.5" />
      </g>
    </svg>
  )
}

export default function Logo({ inverted = false }) {
  return (
    <a
      href="/#inicio"
      className="inline-flex items-center gap-2.5 cursor-pointer group"
      aria-label="Adara, ir al inicio"
    >
      <LogoMark
        className="h-9 w-9 transition-transform duration-200 group-hover:scale-105"
      />
      <span
        className={`font-heading font-extrabold text-xl tracking-tight ${
          inverted ? 'text-white' : 'text-ink'
        }`}
      >
        Adara
      </span>
    </a>
  )
}
