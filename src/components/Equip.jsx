import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const members = [
  {
    name: 'Ayman Charoui',
    role: 'Product Owner + Scrum Master',
    initials: 'AC',
    color: '#d4183d',
    contribution:
      "Implementació del mòdul de Pel·lícules i Categories (Relació N:M). Refactorització de la interfície d'usuari i integració final dels mòduls. Correccions d'infraestructura Docker.",
  },
  {
    name: 'Danna Guevara',
    role: 'Tech Lead + Documentació',
    initials: 'DG',
    color: '#14b8a6',
    contribution:
      "Creació del CRUD complet de Sales. Documentació tècnica i arquitectura. Configuració de l'entorn Docker compartit per a l'equip.",
  },
  {
    name: 'Ismael Achamrouk',
    role: 'QA + Frontend',
    initials: 'IA',
    color: '#9333ea',
    contribution:
      "Implementació del sistema d'Autenticació. Desenvolupament del mòdul de Sessions connectant pel·lícules amb sales. Proves funcionals del CRUD.",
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

export default function Equip() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="equip" className="py-28 px-6" ref={ref}>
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
            Mòdul 0613
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            L'Equip G3
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="grid md:grid-cols-3 gap-6"
        >
          {members.map((member, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass-card rounded-2xl p-7 flex flex-col hover:scale-[1.02] transition-transform duration-300"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black mb-6"
                style={{
                  background: `${member.color}18`,
                  border: `2px solid ${member.color}35`,
                }}
              >
                <span style={{ color: member.color }}>{member.initials}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <p
                className="text-xs font-black uppercase tracking-widest mb-5"
                style={{ color: member.color }}
              >
                {member.role}
              </p>
              <p
                className="text-sm leading-relaxed flex-1"
                style={{ color: 'rgba(255,255,255,0.48)' }}
              >
                {member.contribution}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
