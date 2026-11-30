import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Registration from './components/Registration.jsx'
import Team from './components/Team.jsx'
import Gallery from './components/Gallery.jsx'
import Footer from './components/Footer.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import useReveal from './hooks/useReveal.js'
import { productGroups } from './data/products.js'

const allProducts = productGroups.flatMap((group) => group.items)

export default function App() {
  const [cart, setCart] = useLocalStorage('bunrun-cart', {}) // { productId: quantity }
  const [wishlist, setWishlist] = useLocalStorage('bunrun-wishlist', [])
  const [search, setSearch] = useState('')
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  useReveal()

  const cartItems = allProducts
    .filter((p) => cart[p.id] > 0)
    .map((p) => ({ ...p, quantity: cart[p.id] }))
  const cartCount = cartItems.reduce((sum, p) => sum + p.quantity, 0)
  const cartTotal = cartItems.reduce((sum, p) => sum + p.price * p.quantity, 0)

  const changeQuantity = (id, change) =>
    setCart((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + change }
      if (next[id] <= 0) delete next[id]
      return next
    })

  const toggleWishlist = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const showProducts = () =>
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlist.length}
        wishlistOnly={wishlistOnly}
        search={search}
        onSearch={setSearch}
        onSearchSubmit={showProducts}
        onWishlistClick={() => { setWishlistOnly((v) => !v); showProducts() }}
        onCartClick={() => setCartOpen(true)}
      />
      <main>
        <Hero onSpecialClick={showProducts} />
        <About />
        <Products
          search={search}
          wishlist={wishlist}
          wishlistOnly={wishlistOnly}
          onToggleWishlist={toggleWishlist}
          onAdd={(id) => changeQuantity(id, 1)}
        />
        <Registration />
        <Team />
        <Gallery />
        <section className="location">
          <iframe
            title="Bakery location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7609.02616130322!2d78.41264240585717!3d17.53074215222294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8e3b64cd1f4d%3A0xe09b9e7554ecde4!2sVenus%20Rock%20Heights!5e0!3m2!1sen!2sin!4v1781799916703!5m2!1sen!2sin"
            width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        total={cartTotal}
        onChange={changeQuantity}
        onClose={() => setCartOpen(false)}
      />
    </>
  )
}
