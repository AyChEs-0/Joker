import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const faqs = [
  {
    q: "Per què PDO i no utilitzar directament mysql_?",
    a: "mysql_ és obsolet des de PHP 5.5 i eliminat en PHP 7. Però el motiu real és seguretat: mysql_ no suporta prepared statements nativament, el que fa impossible prevenir SQL Injection de forma consistent. PDO és l'estàndard modern i és agnòstic de base de dades — el mateix codi funciona amb MySQL, PostgreSQL o SQLite.",
  },
  {
    q: "Podries explicar un SQL Injection amb un exemple real?",
    a: "Si el login fa SELECT * FROM users WHERE email='$email' i l'usuari escriu ' OR '1'='1' --, la consulta es converteix en SELECT * FROM users WHERE email='' OR '1'='1' — sempre és vertader i retorna tots els usuaris. Amb PDO i prepared statements, el caràcter ' és tractat com a text literal, mai com a part del SQL.",
  },
  {
    q: "Per què BCRYPT i no MD5 per a les contrasenyes?",
    a: "MD5 és ràpid — i això és el problema. Un atacant pot provar milions de contrasenyes per segon. BCRYPT és intencionadament lent i té un 'cost factor' ajustable. A més, BCRYPT afegeix un 'salt' automàtic, de manera que dues contrasenyes idèntiques generen hashes completament diferents, eliminant els atacs de taula arc de sant Martí.",
  },
  {
    q: "Quin és el cicle de vida d'una petició en el vostre MVC?",
    a: "El navegador envia POST a index.php → el Front Controller detecta l'acció i instancia el controlador → el controlador valida i sanititza → passa dades netes al Model → el Model executa la consulta amb PDO → retorna resultat al controlador → el controlador aplica PRG: redirigeix a GET → la vista llegeix i escapa les dades amb htmlspecialchars.",
  },
  {
    q: "Com heu gestionat els errors de base de dades?",
    a: "PDO en mode ERRMODE_EXCEPTION llença una PDOException quan hi ha un error. L'hem envoltat amb try/catch al controlador: si l'email ja existeix (violació d'índex únic), capturem l'excepció i mostrem un missatge específic a l'usuari. Si és un error inesperat, el logem i mostrem un missatge genèric — mai exposem detalls tècnics a l'usuari final.",
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" className="py-28 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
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
            Preparats per Defensar-ho
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Preguntes que ens Podeu Fer
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-sm max-w-lg mx-auto"
            style={{ color: 'rgba(255,255,255,0.38)' }}
          >
            Aquesta secció reflecteix el 20% de la rúbrica dedicat a la defensa oral del treball.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="flex items-start gap-4 flex-1 min-w-0 pr-4">
                  <span
                    className="text-xs font-black flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(212,24,61,0.15)', color: '#d4183d' }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">{faq.q}</h3>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-2xl font-light flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full"
                  style={{
                    color: '#d4183d',
                    background: 'rgba(212,24,61,0.1)',
                  }}
                >
                  +
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-16">
                      <div
                        className="w-full h-px mb-4"
                        style={{ background: 'rgba(212,24,61,0.12)' }}
                      />
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'rgba(255,255,255,0.62)' }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
