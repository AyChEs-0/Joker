import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background orb */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, #d4183d 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,24,61,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,24,61,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7"
        >
          <span
            className="text-xs font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full"
            style={{
              background: 'rgba(212, 24, 61, 0.12)',
              border: '1px solid rgba(212, 24, 61, 0.4)',
              color: '#d4183d',
            }}
          >
            Mòdul 0613 · PHP Natiu
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-black mb-5 tracking-tight"
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)', color: 'white', lineHeight: 1.02 }}
        >
          Cine Lumière
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl font-medium mb-6"
          style={{ color: 'rgba(255,255,255,0.55)' }}
        >
          Fonaments del desenvolupament web servidor
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          Construcció d'una arquitectura MVC manual, gestió segura de bases de dades amb PDO
          i implementació del patró PRG — tot sense cap framework.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-xl font-bold text-white transition-all duration-200 hover:scale-105 hover:brightness-110"
            style={{
              background: '#d4183d',
              boxShadow: '0 0 30px rgba(212,24,61,0.35)',
            }}
          >
            Veure el codi
          </a>
          <a
            href="#mvc"
            className="px-8 py-3.5 rounded-xl font-bold transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(212,24,61,0.35)',
              color: 'rgba(255,255,255,0.8)',
            }}
          >
            Com ho vam fer
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] uppercase tracking-[0.3em] font-semibold"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, rgba(212,24,61,0.8), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
