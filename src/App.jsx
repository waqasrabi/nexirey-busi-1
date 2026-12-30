
import { useState, useEffect } from 'react'
import Footer from './components/Footer'

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Categories from './components/Categories'
import Products from './components/Products'
import Newsletter from './components/Newsletter'
import PromoBanner from './components/PromoBanner'
import Contact from './components/Contact'

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)

  useEffect(() => {
    if (!selectedCategory) return

    const section = document.getElementById('products')

    if (!section) return

    let hasEnteredViewport = false

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasEnteredViewport = true
        } else if (hasEnteredViewport) {
          setSelectedCategory(null)
        }
      },
      {
        threshold: 0.01
      }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
    }
  }, [selectedCategory])

  return (
    <>
      <Header onSelectCategory={setSelectedCategory} />

      <main>
        <Hero />
        <About />
        <WhyChooseUs />

        <Categories
          onSelectCategory={setSelectedCategory}
        />

        {selectedCategory && (
          <Products selectedCategory={selectedCategory} />
        )}

        <Newsletter />
        <PromoBanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
