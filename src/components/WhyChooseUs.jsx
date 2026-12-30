
import './WhyChooseUs.css'

const benefits = [
  {
    number: '01',
    title: 'Fresh Healthy Selection',
    description:
      'We focus on fresh vegetables selected for healthy cooking, helping you find the ingredients your kitchen needs.'
  },
  {
    number: '02',
    title: 'Quality You prefer',
    description:
      'From kitchen essentials to seasonal produce, we pay attention to freshness and quality in every selection.'
  },
  {
    number: '03',
    title: 'Fair & Reasonable Prices',
    description:
      'Our aim is to offer good-quality vegetables at fair prices, making fresh produce accessible for local people.'
  },
  {
    number: '04',
    title: 'Convenient Local Service',
    description:
      'Explore our vegetable selection online and contact our shop directly by WhatsApp or phone for your enquiries.'
  }
]

function WhyChooseUs() {
  return (
    <section className="why-choose section-padding">
      <div className="container">

        <div className="why-heading">
          <span className="section-label">
            THE NEXIREY DIFFERENCE
          </span>

          <h2 className="section-title">
            Freshness, Quality & Local Care.
          </h2>

          <p className="section-description">
            We make it easier to discover healthy vegetables
            through a focus on freshness, fair prices, and
            convenient neighbourhood service.
          </p>
        </div>

        <div className="why-grid">
          {benefits.map((benefit) => (
            <div className="why-card" key={benefit.number}>

              <span className="why-number">
                {benefit.number}
              </span>

              <div className="why-card-line"></div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
