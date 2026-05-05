export default function Footer() {
  return (
    <footer
      className="py-10 px-6"
      style={{ borderTop: '1px solid rgba(212, 24, 61, 0.1)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <span className="text-white font-bold text-lg">Cine Lumière</span>
          <span
            className="text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-md"
            style={{ background: '#d4183d', color: 'white' }}
          >
            0613
          </span>
        </div>

        <p
          className="text-sm text-center"
          style={{ color: 'rgba(255,255,255,0.28)' }}
        >
          Cine Lumière · Mòdul 0613 · Equip G3 · Ayman · Danna · Ismael
        </p>

        <div
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'rgba(255,255,255,0.18)' }}
        >
          DAW · CIFP
        </div>
      </div>
    </footer>
  )
}
