import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const positives = [
  "El Docker des del primer dia va eliminar els problemes de 'funciona al meu ordinador' entre els 3 membres de l'equip.",
  "Implementar MVC manual primer ens va donar una base real per entendre Laravel — no és màgia, és el mateix amb comoditat.",
  "El patró PRG va resoldre un problema real d'UX (duplicació en F5) sense cap llibreria externa.",
  "Les Prepared Statements de PDO ens van obligar a pensar en seguretat des del primer moment, no com a afegit final.",
]

const improvements = [
  "Hauríem aplicat el WIP Limit del Trello més estrictament — hi va haver moments amb massa tasques en paral·lel.",
  "La gestió de conflictes de Git en web.php i User.php ens va costar temps que podríem haver estalviat amb millor comunicació prèvia.",
  "Les validacions van quedar disperses entre controlador i vista — amb FormRequest de Laravel ho centralitzaríem des del principi.",
  "L'escapament HTML va ser manual i repetitiu — Blade de Laravel ho automatitza i és menys propens a errors d'omissió.",
]

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function Reflexio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="reflexio" className="py-28 px-6" ref={ref}>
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
            Reflexió Crítica
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Què ens va Ensenyar el 0613
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Positives */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={stagger}
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                style={{ background: 'rgba(74,222,128,0.12)', color: '#4ade80' }}
              >
                ✓
              </div>
              <h3 className="text-lg font-bold text-white">Què va funcionar</h3>
            </motion.div>
            <div className="space-y-3">
              {positives.map((text, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="glass-card rounded-xl p-4 flex items-start gap-3"
                >
                  <span
                    className="flex-shrink-0 text-sm font-bold mt-0.5"
                    style={{ color: '#4ade80' }}
                  >
                    ✓
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Improvements */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={stagger}
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                style={{ background: 'rgba(251,146,60,0.12)', color: '#fb923c' }}
              >
                →
              </div>
              <h3 className="text-lg font-bold text-white">Què milloraríem</h3>
            </motion.div>
            <div className="space-y-3">
              {improvements.map((text, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="glass-card rounded-xl p-4 flex items-start gap-3"
                >
                  <span
                    className="flex-shrink-0 text-sm font-bold mt-0.5"
                    style={{ color: '#fb923c' }}
                  >
                    →
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
