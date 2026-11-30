export default function FormField({ label, error, as: Tag = 'input', children, ...props }) {
  const baseClass = Tag === 'select' ? 'form-select' : 'form-control'

  return (
    <div className="field">
      <Tag className={`${baseClass} ${error ? 'is-invalid' : ''}`}
        aria-label={label} placeholder={Tag === 'input' ? label : undefined} {...props}>
        {children}
      </Tag>
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}
