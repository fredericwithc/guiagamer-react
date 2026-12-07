import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import GameCard from '../../components/GameCard/GameCard'
import jogosData from '../../data/jogos.json'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [jogos, setJogos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setJogos(jogosData.jogos)
      setCarregando(false)
    }, 500)
  }, [])

  return (
    <main className="home">
      <div className="home-container">
        <div className="home-cabecalho">
          <h2>
            Jogos disponiveis
            {!carregando && <span className="home-contador"> {jogos.length}</span>}
          </h2>
          <button 
            className="home-btn-cadastrar"
            onClick={() => navigate('/cadastrar')}
            title="Cadastrar um novo jogo"
          >
            + Cadastrar jogo
          </button>
        </div>

        {carregando ? (
          <p className="home-aviso">Carregando jogos...</p>
        ) : (
          <div className="home-grid">
            {jogos.map((jogo) => (
              <GameCard key={jogo.id} jogo={jogo} />
            ))}
            
            <div 
              className="home-card-novo"
              onClick={() => navigate('/cadastrar')}
              title="Cadastrar um novo jogo"
            >
              <span className="home-card-novo-icone">+</span>
              <span className="home-card-novo-texto">Novo jogo</span>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Home