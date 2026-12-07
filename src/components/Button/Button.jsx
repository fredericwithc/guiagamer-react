import './Button.css'

function Button({ children, variant = 'primary', onClick, type = 'button', title }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}

export default Button