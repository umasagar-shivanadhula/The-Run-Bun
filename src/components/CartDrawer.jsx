import { useEffect } from 'react'

export default function CartDrawer({ open, items, total, onChange, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <aside className="offcanvas offcanvas-end show" role="dialog" aria-label="Your cart">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">Your Cart</h5>
          <button type="button" className="btn-close" aria-label="Close cart" onClick={onClose} />
        </div>
        <div className="offcanvas-body">
          {items.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <ul className="list-group list-group-flush">
                {items.map((p) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center px-0" key={p.id}>
                    <div>
                      <strong>{p.name} {p.category}</strong>
                      <div>₹{p.price} × {p.quantity}</div>
                    </div>
                    <div className="btn-group btn-group-sm">
                      <button type="button" className="btn btn-outline-secondary"
                        aria-label={`Decrease ${p.name} ${p.category}`} onClick={() => onChange(p.id, -1)}>−</button>
                      <button type="button" className="btn btn-outline-secondary"
                        aria-label={`Increase ${p.name} ${p.category}`} onClick={() => onChange(p.id, 1)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="fs-5 fw-bold mt-3">Total: ₹{total}</p>
            </>
          )}
        </div>
      </aside>
      <div className="offcanvas-backdrop fade show" onClick={onClose} />
    </>
  )
}
