import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Detonado from './pages/Detonado/Detonado'
import Cadastrar from './pages/Cadastrar/Cadastrar'
import CadastrarEtapa from './pages/CadastrarEtapa/CadastrarEtapa'
import NotFound from './pages/NotFound/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detonado/:id" element={<Detonado />} />
        <Route path="/detonado/:id/cadastrar-etapa" element={<CadastrarEtapa />} />
        <Route path="/cadastrar" element={<Cadastrar />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App