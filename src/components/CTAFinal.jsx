import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTAFinal() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-36 px-6 relative overflow-hidden" ref={ref}>
      {/* Pulsing orb */}
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, #d4183d 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Second orb offset */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, #800000 0%, transparent 70%)',
          top: '30%',
          left: '60%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span
            className="text-xs font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full"
            style={{
              background: 'rgba(212,24,61,0.1)',
              border: '1px solid rgba(212,24,61,0.3)',
              color: '#d4183d',
            }}
          >
            Mòdul 0613 · Conclusió
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-black text-white mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1.05 }}
        >
          De PHP Natiu a Laravel
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg leading-relaxed mb-12"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          El mòdul 0613 no és el destí — és la base. Cada decisió que hem pres aquí té un
          equivalent automatitzat a Laravel. Ara sabem per què existeix cada cosa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.33 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#"
            className="px-9 py-4 rounded-xl font-bold text-white transition-all duration-200 hover:scale-105 hover:brightness-110"
            style={{
              background: '#d4183d',
              boxShadow: '0 0 40px rgba(212,24,61,0.35)',
            }}
          >
            Veure projecte M0616 →
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-9 py-4 rounded-xl font-bold transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.65)',
            }}
          >
            Codi font →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
