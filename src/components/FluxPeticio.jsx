import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'La petició arriba',
    content:
      "El navegador envia un POST a index.php?action=afegir amb les dades del formulari. El nostre Front Controller (index.php) detecta l'acció i instancia el controlador adequat. No hi ha múltiples punts d'entrada — tot passa per un sol arxiu.",
    detail:
      "Per què un sol arxiu? Perquè és més fàcil aplicar seguretat global en un lloc que en 50 arxius separats.",
    icon: '→',
  },
  {
    number: '02',
    title: 'El controlador valida',
    content:
      "Abans de tocar la base de dades, el controlador neteja i valida: trim() elimina espais, filter_var() comprova el format de l'email, i si alguna cosa falla, atura el procés i mostra els errors a la vista. Les dades no arriben mai al Model si no són vàlides.",
    detail:
      "Per què validar al controlador i no al Model? Perquè el controlador coneix el context de la petició. El Model no sap si ve d'un formulari web o d'una API.",
    icon: '✓',
  },
  {
    number: '03',
    title: 'El model actua de forma segura',
    content:
      "El controlador passa dades netes al Model. Aquí: password_hash() genera el hash BCRYPT, PDO prepara la sentència SQL i l'executa amb les dades com a paràmetres separats. Si l'email ja existeix, PDO llença una excepció que el controlador captura.",
    detail:
      "Per què separar la preparació de l'execució? Perquè PDO envia el SQL al servidor MySQL primer, i les dades després — el servidor mai les interpreta com a codi.",
    icon: '🔒',
  },
  {
    number: '04',
    title: 'La resposta amb PRG',
    content:
      "Si tot ha anat bé, el controlador NO carrega una vista directament. Envia una capçalera Location amb la URL del llistat. El navegador fa una nova petició GET neta. El controlador carrega la vista amb un missatge de confirmació. Si l'usuari prem F5, només refà el GET.",
    detail:
      "Resultat: cap usuari duplicat per recàrrega accidental. Comportament professional sense cap framework.",
    icon: '↪',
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

export default function FluxPeticio() {
  const [activeStep, setActiveStep] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="flux" className="py-28 px-6" ref={ref}>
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
            Què Passa Exactament?
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Quan l'Usuari Prem 'Guardar'...
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
        >
          {/* Step tabs */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
          >
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className="p-4 rounded-xl text-left transition-all duration-300"
                style={{
                  background:
                    activeStep === i
                      ? 'rgba(212,24,61,0.14)'
                      : 'rgba(25,10,10,0.4)',
                  border: `1px solid ${activeStep === i ? 'rgba(212,24,61,0.5)' : 'rgba(212,24,61,0.1)'}`,
                  transform: activeStep === i ? 'translateY(-2px)' : 'none',
                }}
              >
                <div
                  className="text-xs font-black mb-1.5"
                  style={{
                    color: activeStep === i ? '#d4183d' : 'rgba(212,24,61,0.35)',
                  }}
                >
                  Pas {step.number}
                </div>
                <div
                  className="text-sm font-bold leading-tight"
                  style={{
                    color: activeStep === i ? 'white' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {step.title}
                </div>
              </button>
            ))}
          </motion.div>

          {/* Progress bar */}
          <motion.div variants={fadeInUp} className="mb-6">
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ background: 'rgba(212,24,61,0.12)' }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: '#d4183d' }}
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </motion.div>

          {/* Step content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-start gap-6">
                <div
                  className="text-6xl font-black flex-shrink-0 leading-none select-none"
                  style={{ color: 'rgba(212,24,61,0.18)' }}
                >
                  {steps[activeStep].number}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {steps[activeStep].title}
                  </h3>
                  <p
                    className="text-base leading-relaxed mb-6"
                    style={{ color: 'rgba(255,255,255,0.62)' }}
                  >
                    {steps[activeStep].content}
                  </p>
                  <div
                    className="rounded-xl px-5 py-4 text-sm leading-relaxed"
                    style={{
                      background: 'rgba(212,24,61,0.07)',
                      border: '1px solid rgba(212,24,61,0.2)',
                      color: '#d4183d',
                    }}
                  >
                    <span className="font-black">→ </span>
                    {steps[activeStep].detail}
                  </div>
                </div>
              </div>

              <div
                className="flex justify-between items-center mt-8 pt-5"
                style={{ borderTop: '1px solid rgba(212,24,61,0.1)' }}
              >
                <button
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  className="text-sm font-semibold px-5 py-2 rounded-lg transition-all"
                  style={{
                    color: activeStep === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.65)',
                    background: activeStep === 0 ? 'transparent' : 'rgba(255,255,255,0.06)',
                    cursor: activeStep === 0 ? 'not-allowed' : 'pointer',
                  }}
                >
                  ← Anterior
                </button>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.25)' }}
                >
                  {activeStep + 1} / {steps.length}
                </span>
                <button
                  onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="text-sm font-bold px-5 py-2 rounded-lg transition-all"
                  style={{
                    color: activeStep === steps.length - 1 ? 'rgba(255,255,255,0.18)' : 'white',
                    background:
                      activeStep === steps.length - 1 ? 'transparent' : '#d4183d',
                    cursor: activeStep === steps.length - 1 ? 'not-allowed' : 'pointer',
                  }}
                >
                  Següent →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
