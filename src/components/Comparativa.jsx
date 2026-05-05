import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const rows = [
  {
    cosa: 'Routing',
    natiu: 'index.php?action=X manual',
    laravel: 'web.php declaratiu',
  },
  {
    cosa: 'Seguretat CSRF',
    natiu: 'Manual (token en sessió)',
    laravel: 'Automàtic en cada formulari',
  },
  {
    cosa: 'Consultes SQL',
    natiu: 'PDO + prepared statements',
    laravel: 'Eloquent ORM',
  },
  {
    cosa: 'Validació',
    natiu: 'filter_var() + condicionals',
    laravel: 'FormRequest classes',
  },
  {
    cosa: 'Contrasenyes',
    natiu: 'password_hash() manual',
    laravel: 'Cast hashed automàtic',
  },
  {
    cosa: 'Vistes',
    natiu: 'htmlspecialchars() manual',
    laravel: 'Blade {{ }} auto-escaping',
  },
  {
    cosa: 'Patró PRG',
    natiu: "header('Location:...') manual",
    laravel: "redirect()->with()",
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export default function Comparativa() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="comparativa" className="py-28 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs font-black uppercase tracking-[0.25em] mb-4"
            style={{ color: '#d4183d' }}
          >
            El Valor del Camí Difícil
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-6"
          >
            Ara Entenem Per Què Existeix Laravel
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.45)' }}
          >
            Després de fer-ho tot a mà, Laravel no és màgia — és el mateix que hem fet
            nosaltres, però automatitzat i testejat per milers de persones.
          </motion.p>
        </motion.div>

        {/* Column headers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid grid-cols-3 gap-3 mb-3 px-4"
        >
          <div
            className="text-xs font-black uppercase tracking-widest"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Aspecte
          </div>
          <div
            className="text-xs font-black uppercase tracking-widest text-center"
            style={{ color: '#d4183d' }}
          >
            PHP Natiu (nosaltres)
          </div>
          <div
            className="text-xs font-black uppercase tracking-widest text-center"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Laravel (0616)
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="space-y-2"
        >
          {rows.map((row, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass-card grid grid-cols-3 gap-3 rounded-xl p-4 items-center hover:scale-[1.01] transition-transform duration-200"
            >
              <div className="text-sm font-bold text-white">{row.cosa}</div>
              <div
                className="text-xs text-center px-3 py-2 rounded-lg font-mono leading-relaxed"
                style={{
                  background: 'rgba(212,24,61,0.1)',
                  border: '1px solid rgba(212,24,61,0.22)',
                  color: '#d4183d',
                }}
              >
                {row.natiu}
              </div>
              <div
                className="text-xs text-center px-3 py-2 rounded-lg font-mono leading-relaxed"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: 'rgba(255,255,255,0.35)',
                }}
              >
                {row.laravel}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-12 text-sm italic"
          style={{ color: 'rgba(255,255,255,0.35)' }}
        >
          "Quan uses Laravel saps exactament per què existeix cada cosa. Quan no ho has fet a mà, és caixa negra."
        </motion.p>
      </div>
    </section>
  )
}
