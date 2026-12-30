
import { useState } from 'react'
import './Contact.css'

const WHATSAPP_NUMBER = '03XXXXXXXXX'
const DISPLAY_PHONE = 'XXXX XXXXXXX'

function Contact() {
  const [submitting, setSubmitting] = useState(false)
  const [succeeded, setSucceeded] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setSubmitting(true)
    setError('')

    const form = event.target
    const formData = new FormData(form)

    try {
      const response = await fetch(
        'https://formspree.io/f/xvkrwgbp',
        {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json'
          }
        }
      )

      if (response.ok) {
        setSucceeded(true)
        form.reset()
      } else {
        const result = await response.json()
        throw new Error(
          result.errors?.map(item => item.message).join(', ') ||
          'Could not send your enquiry. Please try again.'
        )
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">

        <div className="contact-heading">
          <span className="section-label">
            ORDERS & ENQUIRIES
          </span>

          <h2 className="section-title">
            Fresh Vegetables, Just a Message Away.
          </h2>

          <p className="section-description">
            Have a question about our vegetables or want to
            place an order? Contact our shop through WhatsApp,
            give us a call, or send us an enquiry using the form.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-options">

            <div className="contact-card">
              <div className="contact-icon">W</div>

              <h3>WhatsApp Enquiries</h3>

              <p>
                Message us to ask about available vegetables,
                check prices, or discuss your order.
              </p>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello, I would like to enquire about your fresh vegetables.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">☎</div>

              <h3>Call Our Shop</h3>

              <p>
                Prefer speaking directly? Give us a call
                to ask about our fresh produce and place an order.
              </p>

              <a
                href={`tel:${DISPLAY_PHONE.replace(/[^+\d]/g, '')}`}
                className="contact-phone"
              >
                {DISPLAY_PHONE}
              </a>
            </div>

          </div>

          <div className="contact-form-card">

            <h3>Send Us an Enquiry</h3>

            <p className="contact-form-intro">
              Tell us which vegetables you are interested in
              and leave your phone number. Our shop would
              contact you to discuss availability and your order.
            </p>

            {succeeded ? (

              <div className="contact-success">
                <h4>Thank You!</h4>
                <p>
                  Your enquiry has been sent successfully.
                  We'll contact you soon.
                </p>
              </div>

            ) : (

              <form onSubmit={handleSubmit}>

                <div className="form-group">
                  <label htmlFor="customer-name">Your Name</label>
                  <input
                    id="customer-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="customer-phone">Phone Number</label>
                  <input
                    id="customer-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="customer-message">
                    Your Message
                  </label>

                  <textarea
                    id="customer-message"
                    name="message"
                    rows="5"
                    placeholder="Tell us which vegetables you are interested in..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </button>

                {error && (
                  <p className="contact-error">{error}</p>
                )}

              </form>

            )}

          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
