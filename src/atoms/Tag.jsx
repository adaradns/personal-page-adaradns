export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-block rounded-md bg-brand-50 px-2.5 py-1 text-sm font-semibold text-brand-800 ring-1 ring-inset ring-brand-100 ${className}`}
    >
      {children}
    </span>
  )
}
