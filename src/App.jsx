import Header from './components/Header'
import Inicio from './components/Inicio'
import Sobre from './components/SobreMim'
import Projetos from './components/Projetos'
import Contato from './components/Contato'

export default function App() {
  return (
    <div className="bg-white text-black">
      <Header />
      <main>
        <Inicio />
        <Sobre />
        <Projetos />
        <Contato />
      </main>
    </div>
  )
}