import { useNavigate, useLocation } from 'react-router-dom'
import Button from '../../components/Button/Button'
import './NotFound.css'

function NotFound() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <main className="notfound">
      <div className="notfound-conteudo">
        <h1 className="notfound-titulo">404</h1>
        <h2 className="notfound-subtitulo">Pagina nao encontrada</h2>
        <p className="notfound-descricao">
          A rota <code>{location.pathname}</code> nao existe no GuiaGamer.
        </p>
        <p className="notfound-mensagem">
          Talvez voce tenha digitado algo errado ou o link esteja desatualizado.
        </p>
        
        <div className="notfound-botoes">
          <Button variant="primary" onClick={() => navigate('/')} title="Voltar para a Home">
            Voltar para a lista de jogos
          </Button>
        </div>
      </div>
    </main>
  )
}

export default NotFound