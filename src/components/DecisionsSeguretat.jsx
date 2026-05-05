import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const decisions = [
  {
    id: 1,
    title: 'PDO i Prepared Statements',
    question: 'Per què PDO i no mysql_query()?',
    answer:
      "mysql_query() concatena strings directament al SQL. Si l'usuari escriu ' OR '1'='1 al camp de login, destrueix la consulta. PDO separa el codi SQL de les dades: primer preparem la consulta, després passem les dades per separat. MySQL les tracta com a text pur, mai com a codi. Resultat: SQL Injection matemàticament impossible.",
    before: {
      label: '❌ Vulnerable',
      code: '$db->query("SELECT * FROM users WHERE email=\'$email\'");',
    },
    after: {
      label: '✅ Segur amb PDO',
      code: '$stmt = $db->prepare("SELECT * FROM users WHERE email=?");\n$stmt->execute([$email]);',
    },
  },
  {
    id: 2,
    title: 'password_hash() i BCRYPT',
    question: 'Per què no guardem la contrasenya directament?',
    answer:
      "Si guardem 'password123' a la base de dades i algú accedeix al servidor, té totes les contrasenyes. BCRYPT converteix 'password123' en un hash irreversible com '$2y$10$...' de 60 caràcters. Ni nosaltres podem recuperar la contrasenya original. Per verificar, tornem a fer el hash i comparem — mai desxifrem.",
    before: {
      label: '❌ Guardar text pla',
      code: "INSERT INTO users (password) VALUES ('password123')",
    },
    after: {
      label: '✅ Hash irreversible',
      code: "$hash = password_hash($password, PASSWORD_BCRYPT);\n// $2y$10$aBcDeFgHiJkLmN... (60 chars)",
    },
  },
  {
    id: 3,
    title: "htmlspecialchars() a les vistes",
    question: "Per què escapar l'HTML a les vistes?",
    answer:
      "Si un usuari guarda <script>alert('hackeado')</script> com a nom i la vista el mostra directament, el navegador executa el JavaScript. htmlspecialchars() converteix els caràcters perillosos en entitats HTML inofensives: &lt;script&gt;. El navegador el mostra com a text, mai l'executa. Això es diu XSS Prevention.",
    before: {
      label: '❌ XSS possible',
      code: "echo $user['name']; // executa JS maliciós",
    },
    after: {
      label: '✅ XSS previngut',
      code: "echo htmlspecialchars($user['name'], ENT_QUOTES, 'UTF-8');",
    },
  },
  {
    id: 4,
    title: 'El patró PRG (Post/Redirect/Get)',
    question: 'Per què redirigim després d\'un formulari?',
    answer:
      "Si l'usuari crea un usuari i recarrega la pàgina (F5), el navegador reenvía el formulari POST i es crea l'usuari dos vegades. El patró PRG resol això: després d'un POST exitós, redirigim a una pàgina GET. Si l'usuari recarrega, només refà el GET (llegir dades), mai el POST (escriure dades). Evita duplicats sense que l'usuari faci res especial.",
    before: {
      label: '❌ Sense PRG',
      code: "// POST → Vista directa\n// F5 → Reenvía POST → Duplicat!",
    },
    after: {
      label: '✅ Amb PRG',
      code: "// POST → header('Location: /list') → GET\n// F5 → Només refà GET → Cap duplicat",
    },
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

export default function DecisionsSeguretat() {
  const [openId, setOpenId] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="seguretat" className="py-28 px-6" ref={ref}>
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
            No és Paranoia, és Engineering
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Per Què Cada Decisió de Seguretat?
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={stagger}
          className="space-y-3"
        >
          {decisions.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left group"
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
              >
                <div className="flex-1 min-w-0 pr-4">
                  <p
                    className="text-xs font-black uppercase tracking-widest mb-1"
                    style={{ color: '#d4183d' }}
                  >
                    {item.title}
                  </p>
                  <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                    {item.question}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: openId === item.id ? 45 : 0 }}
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
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-7">
                      <div
                        className="w-full h-px mb-5"
                        style={{ background: 'rgba(212,24,61,0.15)' }}
                      />
                      <p
                        className="text-sm leading-relaxed mb-5"
                        style={{ color: 'rgba(255,255,255,0.62)' }}
                      >
                        {item.answer}
                      </p>

                      {item.before && (
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div
                            className="rounded-xl p-4"
                            style={{
                              background: 'rgba(220,50,50,0.07)',
                              border: '1px solid rgba(220,50,50,0.2)',
                            }}
                          >
                            <p
                              className="text-xs font-bold mb-2.5"
                              style={{ color: '#f87171' }}
                            >
                              {item.before.label}
                            </p>
                            <code
                              className="text-xs font-mono whitespace-pre-wrap block leading-relaxed"
                              style={{ color: 'rgba(255,255,255,0.55)' }}
                            >
                              {item.before.code}
                            </code>
                          </div>
                          <div
                            className="rounded-xl p-4"
                            style={{
                              background: 'rgba(50,200,100,0.07)',
                              border: '1px solid rgba(50,200,100,0.2)',
                            }}
                          >
                            <p
                              className="text-xs font-bold mb-2.5"
                              style={{ color: '#4ade80' }}
                            >
                              {item.after.label}
                            </p>
                            <code
                              className="text-xs font-mono whitespace-pre-wrap block leading-relaxed"
                              style={{ color: 'rgba(255,255,255,0.55)' }}
                            >
                              {item.after.code}
                            </code>
                          </div>
                        </div>
                      )}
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
