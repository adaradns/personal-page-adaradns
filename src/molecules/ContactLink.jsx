export default function ContactLink({ href, icon: Icon, label }) {
  const isMail = href.startsWith('mailto:')
  return (
    <a
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      className="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-brand-600 hover:border-brand-300 hover:bg-brand-50 transition-colors duration-150"
      aria-label={label}
      title={label}
    >
      <Icon size={22} aria-hidden="true" />
    </a>
  )
}
