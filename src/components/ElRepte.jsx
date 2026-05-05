import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const cards = [
  {
    icon: '🏗️',
    title: 'Entendre els fonaments',
    text: "Abans d'usar un framework com Laravel, vam implementar el patró MVC manualment. Això ens va permetre entendre exactament què fa cada capa i per què existeix — no només com usar-la.",
  },
  {
    icon: '👁️',
    title: 'Sense màgia, sense misteri',
    text: "Laravel fa moltes coses automàticament. En PHP natiu, cada línia de seguretat, cada validació i cada connexió a la base de dades és nostra. Si falla, sabem exactament on mirar.",
  },
  {
    icon: '📚',
    title: 'Requisit del mòdul 0613',
    text: "El mòdul exigeix demostrar comprensió real del cicle petició-resposta, l'accés segur a dades amb PDO i la separació de responsabilitats. Un framework ho oculta. PHP natiu ho exposa.",
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

export default function ElRepte() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="repte" className="py-28 px-6" ref={ref}>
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
            La Decisió de Partida
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Per què PHP Natiu?
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="grid md:grid-cols-3 gap-6"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass-card rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02]"
              style={{ cursor: 'default' }}
            >
              <div className="text-5xl mb-6">{card.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {card.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
