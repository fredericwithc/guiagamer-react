import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import EtapaCard from '../../components/EtapaCard/EtapaCard'
import jogosData from '../../data/jogos.json'
import './Detonado.css'

function Detonado() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [jogo, setJogo] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      const jogoEncontrado = jogosData.jogos.find((j) => j.id === Number(id))
      setJogo(jogoEncontrado || null)
      setCarregando(false)
    }, 500)
  }, [id])

  if (carregando) {
    return (
      <main className="detonado">
        <p className="detonado-aviso">Carregando detonado...</p>
      </main>
    )
  }

  if (!jogo) {
    return (
      <main className="detonado">
        <p className="detonado-aviso">Jogo nao encontrado.</p>
        <button className="btn-voltar" onClick={() => navigate('/')}>
          Voltar para a lista
        </button>
      </main>
    )
  }

  return (
    <main className="detonado">
      <button className="btn-voltar" onClick={() => navigate('/')}>
        Voltar
      </button>

      <div className="detonado-cabecalho">
        {jogo.imagem_url && (
          <img src={jogo.imagem_url} alt={jogo.nome} className="detonado-capa" />
        )}
        <div className="detonado-info">
          <h2 className="detonado-titulo">{jogo.nome}</h2>
          <p className="detonado-plataforma">{jogo.plataforma}</p>
          <p className="detonado-descricao">{jogo.descricao}</p>
        </div>
      </div>

      <div className="detonado-etapas-cabecalho">
        <h3 className="detonado-subtitulo">Etapas</h3>
        <button 
          className="detonado-btn-nova-etapa"
          onClick={() => navigate(`/detonado/${jogo.id}/cadastrar-etapa`)}
          title="Cadastrar uma nova etapa para este jogo"
        >
          + Cadastrar etapa
        </button>
      </div>
      
      {jogo.etapas && jogo.etapas.length > 0 ? (
        <div className="detonado-etapas">
          {jogo.etapas.map((etapa) => (
            <EtapaCard key={etapa.id} etapa={etapa} jogoId={jogo.id} />
          ))}
        </div>
      ) : (
        <p className="detonado-aviso">Nenhuma etapa cadastrada para esse jogo.</p>
      )}
    </main>
  )
}

export default Detonado