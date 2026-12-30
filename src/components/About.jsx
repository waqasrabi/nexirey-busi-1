
import './About.css'

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="container about-container">

        <div className="about-image">
          <img
            src="/images/about-vegetables.jpg"
            alt="Fresh vegetables carefully arranged at Nexirey vegetable shop"
          />

          <div className="about-image-tag">
            <span>FRESHNESS YOU PREFER</span>
            <p>Quality produce, Healthy Kitchen.</p>
          </div>
        </div>

        <div className="about-content">

          <span className="section-label">
            ABOUT NEXIREY
          </span>

          <h2 className="section-title">
            Fresh Produce.
            <span> Quality Local Service.</span>
          </h2>

          <p>
            At Nexirey, we think that good food begins
            with fresh ingredients. Our neighbourhood
            vegetable shop brings together a carefully
            selected range of fresh vegetables for your
            cooking.
          </p>

          <p>
            From healthy kitchen essentials to seasonal
            produce and fresh greens, we focus on quality,
            freshness, and fair prices. We take pride in
            serving our local community and helping people
            find the vegetables they need.
          </p>

          <a href="#categories" className="btn btn-primary">
            Explore Categories
          </a>

        </div>

      </div>
    </section>
  )
}

export default About
