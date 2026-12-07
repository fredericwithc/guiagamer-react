import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Button from '../../components/Button/Button'
import FormField from '../../components/FormField/FormField'
import './Cadastrar.css'

function Cadastrar() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const [nome, setNome] = useState('')
  const [plataforma, setPlataforma] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagemUrl, setImagemUrl] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [sucesso, setSucesso] = useState(false)

  function handleSubmit(evento) {
    evento.preventDefault()
    
    setEnviando(true)
    
    // simula o envio ao servidor
    setTimeout(() => {
      setEnviando(false)
      setSucesso(true)
      
      // volta pra Home depois de 2 segundos
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }, 1000)
  }

  return (
    <main className="cadastrar">
      <Button variant="secondary" onClick={() => navigate('/')} title="Voltar para a lista de jogos">
        Voltar
      </Button>

      <h2 className="cadastrar-titulo">Cadastrar novo jogo</h2>
      
      <p className="cadastrar-rota">
        Rota atual: <code>{location.pathname}</code>
      </p>

      {sucesso ? (
        <div className="cadastrar-sucesso">
          Jogo cadastrado com sucesso! Redirecionando...
        </div>
      ) : (
        <form className="cadastrar-form" onSubmit={handleSubmit}>
          <FormField
            label="Nome do jogo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Super Mario World"
            required
          />
          
          <FormField
            label="Plataforma"
            value={plataforma}
            onChange={(e) => setPlataforma(e.target.value)}
            placeholder="Ex: Super Nintendo"
            required
          />
          
          <FormField
            label="Descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Sobre o que eh o jogo..."
            textarea
          />
          
          <FormField
            label="URL da imagem (opcional)"
            value={imagemUrl}
            onChange={(e) => setImagemUrl(e.target.value)}
            placeholder="https://exemplo.com/capa.jpg"
          />
          
          <div className="cadastrar-botoes">
            <Button variant="secondary" onClick={() => navigate('/')} title="Cancelar cadastro">
              Cancelar
            </Button>
            <Button variant="primary" type="submit" title="Salvar o novo jogo">
              {enviando ? 'Salvando...' : 'Salvar jogo'}
            </Button>
          </div>
        </form>
      )}
    </main>
  )
}

export default Cadastrar