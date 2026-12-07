import './FormField.css'

function FormField({ label, type = 'text', value, onChange, placeholder, required = false, textarea = false }) {
  return (
    <div className="form-field">
      <label className="form-field-label">
        {label}
        {required && <span className="form-field-required"> *</span>}
      </label>
      
      {textarea ? (
        <textarea
          className="form-field-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          required={required}
        />
      ) : (
        <input
          type={type}
          className="form-field-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
        />
      )}
    </div>
  )
}

export default FormField