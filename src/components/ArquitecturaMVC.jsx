import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const columns = [
  {
    key: 'model',
    title: 'Model',
    subtitle: 'Què sap la app?',
    bg: 'rgba(10, 32, 30, 0.55)',
    border: 'rgba(20, 184, 166, 0.25)',
    accent: '#14b8a6',
    items: [
      'Parla amb MySQL via PDO',
      'Retorna dades, no HTML',
      'Conté tota la lògica SQL',
      'Protegeix contra SQL Injection',
    ],
    question:
      'Per què aquí? Perquè si canviem de MySQL a PostgreSQL, només canviem el Model.',
  },
  {
    key: 'controller',
    title: 'Controlador',
    subtitle: 'Qui decideix?',
    bg: 'rgba(35, 5, 15, 0.65)',
    border: 'rgba(212, 24, 61, 0.45)',
    accent: '#d4183d',
    featured: true,
    items: [
      "Rep la petició de l'usuari",
      "Valida les dades d'entrada",
      'Diu al Model què fer',
      'Tria quina Vista carregar',
    ],
    question:
      "Per què aquí? Perquè el controlador és l'únic que coneix tant les dades com la presentació.",
  },
  {
    key: 'view',
    title: 'Vista',
    subtitle: "Què veu l'usuari?",
    bg: 'rgba(15, 10, 30, 0.55)',
    border: 'rgba(147, 51, 234, 0.25)',
    accent: '#9333ea',
    items: [
      'Només rep dades ja processades',
      'No fa cap consulta SQL',
      "Escapa l'HTML amb htmlspecialchars()",
      'No conté lògica de negoci',
    ],
    question:
      'Per què aquí? Perquè si el disseny canvia, no cal tocar res més.',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

export default function ArquitecturaMVC() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="mvc" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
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
            Per Què Separar en Capes?
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-8"
          >
            L'Arquitectura MVC Manual
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-base leading-relaxed max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            La pregunta no era <em>com</em> implementar MVC, sinó <em>per què</em> té sentit
            separar el codi en tres capes. La resposta és senzilla: quan tot barrejat, canviar
            una cosa trenca una altra. Amb MVC, pots canviar com es veu una pàgina sense tocar
            la lògica, i canviar la base de dades sense tocar la presentació.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="relative"
        >
          {/* Animated connecting arrow */}
          <div className="hidden md:block absolute top-1/2 left-[16.66%] right-[16.66%] -translate-y-1/2 z-0 pointer-events-none">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.7, ease: 'easeOut' }}
              style={{ transformOrigin: 'left center' }}
            >
              <div
                className="w-full"
                style={{
                  height: '2px',
                  background: 'linear-gradient(to right, #14b8a6, #d4183d, #9333ea)',
                }}
              />
              {/* Arrowhead */}
              <div
                style={{
                  position: 'absolute',
                  right: -6,
                  top: -4,
                  width: 0,
                  height: 0,
                  borderTop: '5px solid transparent',
                  borderBottom: '5px solid transparent',
                  borderLeft: '10px solid #9333ea',
                }}
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {columns.map((col) => (
              <motion.div
                key={col.key}
                variants={fadeInUp}
                className={`relative z-10 rounded-2xl p-7 flex flex-col ${col.featured ? 'md:-mt-5 md:mb-5' : ''}`}
                style={{
                  background: col.bg,
                  border: `1px solid ${col.border}`,
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                }}
              >
                <div className="mb-5">
                  <span
                    className="text-xs font-black uppercase tracking-widest mb-1 block"
                    style={{ color: col.accent }}
                  >
                    {col.subtitle}
                  </span>
                  <h3 className="text-2xl font-black text-white">{col.title}</h3>
                  {col.featured && (
                    <span
                      className="text-xs font-bold uppercase tracking-widest mt-2 inline-block px-2 py-0.5 rounded"
                      style={{ background: `${col.accent}20`, color: col.accent }}
                    >
                      Punt central
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {col.items.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: 'rgba(255,255,255,0.72)' }}
                    >
                      <span className="mt-0.5 flex-shrink-0 text-xs" style={{ color: col.accent }}>
                        ▸
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div
                  className="text-xs leading-relaxed p-4 rounded-xl"
                  style={{
                    background: `${col.accent}12`,
                    border: `1px solid ${col.accent}28`,
                    color: col.accent,
                  }}
                >
                  {col.question}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
