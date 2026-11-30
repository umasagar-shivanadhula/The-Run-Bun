import { useState } from 'react'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Shop', 'products'],
  ['Classes', 'classes'], ['Gallery', 'gallery'],
]

export default function Header({
  cartCount, cartTotal, wishlistCount, wishlistOnly, search,
  onSearch, onSearchSubmit, onWishlistClick, onCartClick,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const toggleSearch = () => {
    if (searchOpen) onSearch('')
    setSearchOpen(!searchOpen)
  }

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark" aria-label="Main">
        <div className="container-fluid px-lg-5">
          <a className="navbar-brand" href="#home">
            <img src="images/logo.png" alt="The Bun Run" className="logo" />
          </a>

          <div className="header-actions order-lg-last">
            <button type="button" className="icon-btn" aria-label="Search" onClick={toggleSearch}>
              <i className="fa-solid fa-magnifying-glass" />
            </button>
            <button type="button" className="icon-btn" aria-label="Wishlist"
              aria-pressed={wishlistOnly} onClick={onWishlistClick}>
              <i className={`${wishlistOnly ? 'fa-solid' : 'fa-regular'} fa-heart`} />
              {wishlistCount > 0 && <span className="count">{wishlistCount}</span>}
            </button>
            <button type="button" className="icon-btn" aria-label="Open cart" onClick={onCartClick}>
              <i className="fa-solid fa-cart-shopping" />
              {cartCount > 0 && <span className="count">{cartCount}</span>}
              <span className="cart-total d-none d-sm-inline">₹{cartTotal}</span>
            </button>
            <button type="button" className="navbar-toggler" aria-label="Menu"
              aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          <div className={`collapse navbar-collapse justify-content-center ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav gap-lg-4">
              {links.map(([label, id]) => (
                <li className="nav-item" key={id}>
                  <a className="nav-link" href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <form className="search-bar" onSubmit={(e) => { e.preventDefault(); onSearchSubmit() }}>
          <input type="search" className="form-control" autoFocus aria-label="Search cakes"
            placeholder="Search..."
            value={search} onChange={(e) => onSearch(e.target.value)} />
        </form>
      )}
    </header>
  )
}
