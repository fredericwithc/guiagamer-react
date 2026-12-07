import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          GuiaGamer
        </Link>
        
        <p className="header-subtitulo">
          Seu guia de jogos concentrados em um so lugar e sem spoilers!
        </p>
        
        <nav className="header-nav">
          <Link to="/" className="header-link">Jogos</Link>
          <Link to="/cadastrar" className="header-link">Cadastrar</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header