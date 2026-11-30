export default function ProductCard({ product, liked, onToggleWishlist, onAdd }) {
  const { id, name, price, image, category } = product

  return (
    <article className="product-card">
      <div className="image-box">
        <img src={image} alt={`${name} ${category}`} loading="lazy" />
        <button type="button" className="like-btn" aria-pressed={liked}
          aria-label={`Wishlist ${name} ${category}`} onClick={() => onToggleWishlist(id)}>
          <i className={`${liked ? 'fa-solid' : 'fa-regular'} fa-heart`} />
        </button>
        <span className="tag">{category}</span>
      </div>
      <h3>{name.toUpperCase()}</h3>
      <div className="action-area">
        <p className="price">₹{price}</p>
        <button type="button" className="cart-btn" onClick={() => onAdd(id)}>Add to Cart</button>
      </div>
    </article>
  )
}
