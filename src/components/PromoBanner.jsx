
import './PromoBanner.css'

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="promo-overlay">
        <div className="container">

          <div className="promo-content">

            <span className="section-label">
              FRESH FROM THE MARKET
            </span>

            <h2>
              Good Food Starts
              <span> with Fresh Produce.</span>
            </h2>

            <p>
              Discover fresh vegetables for your healthy
              cooking. From kitchen essentials to seasonal
              favourites, find quality produce for your table.
            </p>

            <a href="#categories" className="btn btn-primary">
              Explore Categories
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}

export default PromoBanner
