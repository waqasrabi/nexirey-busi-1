
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-content">

          <span className="hero-label">
            YOUR NEIGHBOURHOOD VEGETABLE SHOP
          </span>

          <h1>
            Fresh Vegetables.
            <span> Healthy Meal.</span>
          </h1>

          <p>
            Bringing fresh, healthy vegetables to your kitchen.
            Explore our nice selection of locally sourced produce,
            carefully chosen to bring freshness and quality
            to your meal.
          </p>

          <div className="hero-buttons">

            <a href="#categories" className="btn btn-primary">
              Explore Categories
            </a>

            <a href="#about" className="btn btn-secondary">
              About Our Shop
            </a>

          </div>

          <div className="hero-note">
            <span></span>
            Fresh picks for your healthy cooking.
          </div>

        </div>

        <div className="hero-image">

          <img
            src="/images/hero-vegetables.jpg"
            alt="Fresh colourful vegetables displayed at a local vegetable shop"
          />

          <div className="hero-image-caption">
            <span>FRESH FROM THE MARKET</span>
            <p>Good food starts with fresh produce.</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
