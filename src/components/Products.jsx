import ProductCard from './ProductCard.jsx'
import { productGroups } from '../data/products.js'

export default function Products({ search, wishlist, wishlistOnly, onToggleWishlist, onAdd }) {
  const query = search.trim().toLowerCase()
  const visibleGroups = productGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((p) =>
        `${p.name} ${p.category}`.toLowerCase().includes(query) &&
        (!wishlistOnly || wishlist.includes(p.id))),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <section className="product container-fluid px-lg-4 py-4" id="products">
      {visibleGroups.length === 0 && (
        <p className="text-center py-5" role="status">
          {wishlistOnly && wishlist.length === 0 ? 'Your wishlist is empty.' : 'No products found.'}
        </p>
      )}
      {visibleGroups.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <div className="row g-4 mb-4 text-center">
            {group.items.map((product) => (
              <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                <ProductCard
                  product={product}
                  liked={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAdd={onAdd}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
