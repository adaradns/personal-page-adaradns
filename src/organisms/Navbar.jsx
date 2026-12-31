import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../atoms/Logo'
import NavLink from '../molecules/NavLink'
import Button from '../atoms/Button'

// "Proyectos" queda fuera mientras la seccion este oculta en Home.jsx
const navItems = [
  { href: '/#servicios', label: 'Qué hago' },
  { href: '/#proceso', label: 'Cómo trabajo' },
  { href: '/#sobre-mi', label: 'Sobre mí' },
  { href: '/#habilidades', label: 'Tecnologías' },
  { href: '/blog', label: 'Blog' },
]

// Un item queda activo si la URL actual esta en su ruta (ej. /blog y /blog/algun-post)
function isActive(href) {
  if (href.includes('#')) return false
  const path = window.location.pathname.replace(/\/+$/, '')
  return path === href || path.startsWith(`${href}/`)
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled || open
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="container-max flex items-center justify-between h-16 px-4 md:px-8"
        aria-label="Navegacion principal"
      >
        <Logo />

        <ul className="hidden md:flex items-center gap-8" role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href} active={isActive(item.href)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button href="/#contacto" variant="primary" size="sm">
              Pedí un presupuesto
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden rounded-lg p-2 cursor-pointer text-slate-700 hover:bg-slate-100 transition-colors duration-150"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-200">
          <ul className="flex flex-col py-4 px-4 gap-4" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} onClick={closeMenu} active={isActive(item.href)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink href="/#contacto" onClick={closeMenu}>
                Contacto
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
