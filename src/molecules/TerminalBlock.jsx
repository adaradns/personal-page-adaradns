const LINES = [
  'Fan de Jugar roguelikes.',
  'Programar.',
  'Enseñar.',
  'Y entender como funcionan las cosas.',
]

export default function TerminalBlock() {
  return (
    <div className="max-w-xl w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0d1b2a] shadow-lift">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.03]">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
        <span className="font-mono text-xs text-slate-400 ml-2 select-none">adara@portfolio</span>
      </div>

      <div className="p-5">
        <p className="font-mono text-brand-300 text-sm mb-3 select-none">$ whoami --interests</p>
        <ul className="flex flex-col gap-1.5" aria-label="Intereses de Adara">
          {LINES.map((line) => (
            <li key={line} className="font-mono text-sm text-slate-200 flex items-start gap-2">
              <span className="text-brand-400 select-none shrink-0">›</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
