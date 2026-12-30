
import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim()) return

    setSubmitted(true)
    setEmail('')
  }

  return (
    <section id="newsletter" className="newsletter section-padding">
      <div className="container">

        <div className="newsletter-content">

          <span className="section-label">
            STAY CONNECTED
          </span>

          <h2>
            Fresh Updates,
            <span> Straight to Your Inbox.</span>
          </h2>

          <p>
            Stay informed about fresh arrivals, seasonal
            vegetables, and the latest updates from your
            neighbourhood vegetable shop.
          </p>

          {submitted ? (
            <div className="newsletter-success">
              Thank you for your interest!
            </div>
          ) : (
            <form
              className="newsletter-form"
              onSubmit={handleSubmit}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          )}

          <small>
            Stay connected with your local shop.
          </small>

        </div>

      </div>
    </section>
  )
}

export default Newsletter
