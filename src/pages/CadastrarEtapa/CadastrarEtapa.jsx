import { useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import Button from '../../components/Button/Button'
import FormField from '../../components/FormField/FormField'
import jogosData from '../../data/jogos.json'
import './CadastrarEtapa.css'

function CadastrarEtapa() {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()

  const jogo = jogosData.jogos.find((j) => j.id === Number(id))

  const [numero, setNumero] = useState('')
  const [titulo, setTitulo] = useState('')
  const [pistaLeve, setPistaLeve] = useState('')
  const [pistaMedia, setPistaMedia] = useState('')
  const [respostaCompleta, setRespostaCompleta] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [sucesso, setSucesso] = useState(false)

  function handleSubmit(evento) {
    evento.preventDefault()
    setEnviando(true)

    setTimeout(() => {
      setEnviando(false)
      setSucesso(true)

      setTimeout(() => {
        navigate(`/detonado/${id}`)
      }, 2000)
    }, 1000)
  }

  if (!jogo) {
    return (
      <main className="cadastrar-etapa">
        <p className="cadastrar-etapa-aviso">Jogo nao encontrado.</p>
        <Button variant="primary" onClick={() => navigate('/')} title="Voltar para a lista">
          Voltar para a Home
        </Button>
      </main>
    )
  }

  return (
    <main className="cadastrar-etapa">
      <Button variant="secondary" onClick={() => navigate(`/detonado/${id}`)} title="Voltar para o detonado">
        Voltar
      </Button>

      <h2 className="cadastrar-etapa-titulo">Cadastrar nova etapa</h2>
      <p className="cadastrar-etapa-jogo">para <strong>{jogo.nome}</strong></p>

      <p className="cadastrar-etapa-rota">
        Rota atual: <code>{location.pathname}</code>
      </p>

      {sucesso ? (
        <div className="cadastrar-etapa-sucesso">
          Etapa cadastrada com sucesso! Redirecionando...
        </div>
      ) : (
        <form className="cadastrar-etapa-form" onSubmit={handleSubmit}>
          <FormField
            label="Numero da etapa"
            type="number"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            placeholder="Ex: 4"
            required
          />

          <FormField
            label="Titulo da etapa"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Derrotando o primeiro chefe"
            required
          />

          <FormField
            label="Dica leve (sem spoiler)"
            value={pistaLeve}
            onChange={(e) => setPistaLeve(e.target.value)}
            placeholder="Uma sugestao sutil, sem entregar a resposta..."
            textarea
            required
          />

          <FormField
            label="Dica direta"
            value={pistaMedia}
            onChange={(e) => setPistaMedia(e.target.value)}
            placeholder="Orientacao mais clara..."
            textarea
            required
          />

          <FormField
            label="Passo completo"
            value={respostaCompleta}
            onChange={(e) => setRespostaCompleta(e.target.value)}
            placeholder="A resposta detalhada da etapa..."
            textarea
            required
          />

          <div className="cadastrar-etapa-botoes">
            <Button variant="secondary" onClick={() => navigate(`/detonado/${id}`)} title="Cancelar cadastro">
              Cancelar
            </Button>
            <Button variant="primary" type="submit" title="Salvar a nova etapa">
              {enviando ? 'Salvando...' : 'Salvar etapa'}
            </Button>
          </div>
        </form>
      )}
    </main>
  )
}

export default CadastrarEtapa