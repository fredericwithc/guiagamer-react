import './Footer.css'

function Footer() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <h3 className="footer-logo">GuiaGamer</h3>
          <p className="footer-tagline">
            Detonados sem spoilers, do seu jeito.
          </p>
        </div>
      </div>

      <div className="footer-base">
        <p>GuiaGamer © {anoAtual} - Frederic Chomé Bombini Leyenberger</p>
      </div>
    </footer>
  )
}

export default Footer