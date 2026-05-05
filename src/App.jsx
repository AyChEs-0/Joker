import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ElRepte from './components/ElRepte'
import ArquitecturaMVC from './components/ArquitecturaMVC'
import DecisionsSeguretat from './components/DecisionsSeguretat'
import FluxPeticio from './components/FluxPeticio'
import Comparativa from './components/Comparativa'
import Equip from './components/Equip'
import Reflexio from './components/Reflexio'
import FAQ from './components/FAQ'
import CTAFinal from './components/CTAFinal'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ElRepte />
        <ArquitecturaMVC />
        <DecisionsSeguretat />
        <FluxPeticio />
        <Comparativa />
        <Equip />
        <Reflexio />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  )
}
