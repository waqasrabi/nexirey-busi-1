
import './Categories.css'
import shopData from '../data/shopData.json'

function Categories({ onSelectCategory }) {
  return (
    <section className="categories section-padding" id="categories">
      <div className="container">

        <div className="categories-heading">
          <span className="section-label">
            EXPLORE OUR VEGETABLES
          </span>

          <h2 className="section-title">
            Fresh Produce for Every Kitchen.
          </h2>

          <p className="section-description">
            Browse our selection of fresh vegetables,
            from healthy cooking essentials to leafy greens,
            seasonal produce, and fresh herbs.
          </p>
        </div>

        <div className="categories-grid">
          {shopData.categories.map((category) => (
            <a
              href="#products"
              className="category-card"
              key={category.id}
              onClick={(event) => {
                event.preventDefault()
                onSelectCategory(category.id)
              }}
            >
              <img
                src={category.image}
                alt={category.name}
              />

              <div className="category-overlay">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="category-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Categories
