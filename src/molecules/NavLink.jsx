export default function NavLink({ href, children, onClick, active = false }) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`relative text-sm font-semibold transition-colors duration-150 cursor-pointer ${
        active ? 'text-brand-700' : 'text-slate-600 hover:text-brand-700'
      }`}
    >
      {children}
      {active && (
        <span
          className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-brand-400"
          aria-hidden="true"
        />
      )}
    </a>
  )
}
