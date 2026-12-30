
import { useState } from 'react'
import './Header.css'
import shopData from '../data/shopData.json'

function Header({ onSelectCategory }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }

  const handleCategorySelect = (categoryId) => {
    onSelectCategory(categoryId)
    closeMenu()
  }

  return (
    <header className="header">

      <div className="announcement-bar">
        <span className="announcement-message">
          Fresh vegetables. Healthy cooking.
        </span>

        <a
          href="https://zinclyn-tice.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="announcement-credit"
        >
          Technology by <strong>Zinclyn-TICE</strong>
        </a>
      </div>

      <div className="header-main container">

        <a href="#home" className="brand-logo" onClick={closeMenu}>
          NEXIREY
          <span>FRESH VEGETABLES & PRODUCE</span>
        </a>

        <nav className={`header-nav ${menuOpen ? 'active' : ''}`}>

          <a href="#home" onClick={closeMenu}>Home</a>

          <div className={`nav-dropdown ${categoriesOpen ? 'open' : ''}`}>

            <button
              className="nav-dropdown-toggle"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              aria-expanded={categoriesOpen}
            >
              Categories
              <span className="dropdown-arrow">⌄</span>
            </button>

            <div className="nav-dropdown-menu">
              {shopData.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

          </div>

          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#newsletter" onClick={closeMenu}>Newsletter</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

        </nav>

        <div className="header-actions">

          <a
            href="#contact"
            className="header-enquire"
            onClick={closeMenu}
          >
            Enquire
          </a>

          <button
            className="mobile-menu-toggle"
            onClick={() => {
              setMenuOpen(!menuOpen)
              setCategoriesOpen(false)
            }}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

      </div>

    </header>
  )
}

export default Header
