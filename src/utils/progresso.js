const CHAVE = 'guiagamer-progresso'

// le todo o progresso salvo do localStorage
function lerProgresso() {
  const salvo = localStorage.getItem(CHAVE)
  if (!salvo) return {}
  
  try {
    return JSON.parse(salvo)
  } catch {
    return {}
  }
}

// salva o progresso no localStorage
function salvarProgresso(progresso) {
  localStorage.setItem(CHAVE, JSON.stringify(progresso))
}

// retorna as etapas concluidas de um jogo especifico
export function getEtapasConcluidas(jogoId) {
  const progresso = lerProgresso()
  return progresso[jogoId] || []
}

// marca ou desmarca uma etapa como concluida (toggle)
export function toggleEtapaConcluida(jogoId, etapaId) {
  const progresso = lerProgresso()
  const etapas = progresso[jogoId] || []
  
  if (etapas.includes(etapaId)) {
    // se ja esta concluida, remove
    progresso[jogoId] = etapas.filter(id => id !== etapaId)
  } else {
    // se nao esta, adiciona
    progresso[jogoId] = [...etapas, etapaId]
  }
  
  salvarProgresso(progresso)
  return progresso[jogoId]
}

// verifica se uma etapa especifica esta concluida
export function isEtapaConcluida(jogoId, etapaId) {
  const etapas = getEtapasConcluidas(jogoId)
  return etapas.includes(etapaId)
}