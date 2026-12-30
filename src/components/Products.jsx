
import './Products.css'
import shopData from '../data/shopData.json'

function Products({ selectedCategory }) {

  const category = shopData.categories.find(
    (item) => item.id === selectedCategory
  )

  const filteredProducts = shopData.products.filter(
    (product) => product.category === selectedCategory
  )

  if (!category) return null

  return (
    <section className="products section-padding" id="products">
      <div className="container">

        <div className="products-heading">
          <div>
          <span className="section-label">
  FRESH PRODUCE
</span>

            <h2 className="section-title">
              {category.name}
            </h2>
          </div>

          <p>
  Explore our selection of fresh {category.name.toLowerCase()},
  carefully selected for your healthy cooking.
</p>
        </div>

        <div className="products-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  {product.tag && (
                    <span className="product-tag">
                      {product.tag}
                    </span>
                  )}
                </div>

                <div className="product-info">

                  <span className="product-category">
                    {category.name.toUpperCase()}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="product-bottom">
                    <span className="product-price">
                      {product.price}
                    </span>

                    

                    <a href="#contact" className="btn btn-primary">
  Enquire Now
</a>


                  </div>

                </div>
              </div>
            ))
          ) : (
            <p className="section-description">
              No products are currently available in this collection.
            </p>
          )}

        </div>

      </div>
    </section>
  )
}

export default Products
