export default function SectionTitle({ children, subtitle, className = '' }) {
  return (
    <div className={`mb-10 ${className}`}>
      <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-ink">{children}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-slate-600">{subtitle}</p>}
    </div>
  )
}
