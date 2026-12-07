import { useState } from 'react'
import { toggleEtapaConcluida, isEtapaConcluida } from '../../utils/progresso'
import './EtapaCard.css'

function EtapaCard({ etapa, jogoId, onProgressoMudou }) {
  const [pistaAberta, setPistaAberta] = useState(null)
  const [concluida, setConcluida] = useState(isEtapaConcluida(jogoId, etapa.id))

  function togglePista(nivel) {
    if (pistaAberta === nivel) {
      setPistaAberta(null)
    } else {
      setPistaAberta(nivel)
    }
  }

  function handleConcluir() {
    toggleEtapaConcluida(jogoId, etapa.id)
    setConcluida(!concluida)
    
    // avisa o componente pai que o progresso mudou
    if (onProgressoMudou) {
      onProgressoMudou()
    }
  }

  function getTextoPista() {
    if (pistaAberta === 'leve') return etapa.pista_leve
    if (pistaAberta === 'media') return etapa.pista_media
    if (pistaAberta === 'completa') return etapa.resposta_completa
    return ''
  }

  return (
    <div className={`etapa-card ${concluida ? 'etapa-concluida' : ''}`}>
      <div className="etapa-cabecalho">
        <span className="etapa-numero">
          {concluida && <span className="etapa-check">✓ </span>}
          ETAPA {etapa.numero}
        </span>
      </div>
      
      <h3 className="etapa-titulo">{etapa.titulo}</h3>
      
      <div className="etapa-botoes">
        <button 
          className={`btn-pista ${pistaAberta === 'leve' ? 'ativo' : ''}`}
          onClick={() => togglePista('leve')}
          title="Dica sutil, sem entregar a resposta"
        >
          Dica leve
        </button>
        <button 
          className={`btn-pista ${pistaAberta === 'media' ? 'ativo' : ''}`}
          onClick={() => togglePista('media')}
          title="Orientacao mais clara"
        >
          Dica direta
        </button>
        <button 
          className={`btn-pista ${pistaAberta === 'completa' ? 'ativo' : ''}`}
          onClick={() => togglePista('completa')}
          title="Resposta completa (spoiler)"
        >
          Passo completo
        </button>
      </div>
      
      {pistaAberta && (
        <div className="etapa-pista-revelada">
          {getTextoPista()}
        </div>
      )}

      <button 
        className={`btn-concluir ${concluida ? 'desfazer' : ''}`}
        onClick={handleConcluir}
        title={concluida ? 'Desmarcar como concluida' : 'Marcar essa etapa como concluida'}
      >
        {concluida ? 'Etapa concluida' : 'Marcar como concluida'}
      </button>
    </div>
  )
}

export default EtapaCard