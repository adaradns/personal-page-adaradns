export default function NavLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-sm font-semibold text-slate-600 hover:text-brand-700 transition-colors duration-150 cursor-pointer"
    >
      {children}
    </a>
  )
}
