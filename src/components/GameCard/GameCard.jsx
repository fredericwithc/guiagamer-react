import { useNavigate } from 'react-router-dom'
import { getEtapasConcluidas } from '../../utils/progresso'
import './GameCard.css'

function GameCard({ jogo }) {
  const navigate = useNavigate()

  function abrirDetonado() {
    navigate(`/detonado/${jogo.id}`)
  }

  const totalEtapas = jogo.etapas ? jogo.etapas.length : 0
  const etapasConcluidas = getEtapasConcluidas(jogo.id).length
  const temProgresso = etapasConcluidas > 0
  const porcentagem = totalEtapas > 0 ? (etapasConcluidas / totalEtapas) * 100 : 0

  return (
    <div className="game-card" onClick={abrirDetonado}>
      <div className="game-card-capa">
        {jogo.imagem_url ? (
          <img src={jogo.imagem_url} alt={jogo.nome} />
        ) : (
          <span className="game-card-capa-placeholder">capa</span>
        )}
        
        <div className="game-card-progresso">
          <div 
            className="game-card-progresso-barra" 
            style={{ width: `${porcentagem}%` }}
          />
        </div>
      </div>
      
      <div className="game-card-info">
        <h3 className="game-card-nome">{jogo.nome}</h3>
        <p className="game-card-meta">
          <span className="game-card-plataforma">{jogo.plataforma}</span>
        </p>
        <p className="game-card-status">
          {temProgresso 
            ? `${etapasConcluidas} de ${totalEtapas} etapas`
            : 'Nao iniciado'
          }
        </p>
      </div>
    </div>
  )
}

export default GameCard