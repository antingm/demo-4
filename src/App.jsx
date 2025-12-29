import Header from './components/Header'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import StickyFooter from './components/StickyFooter'

function App() {
  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Process />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <StickyFooter />
    </div>
  )
}

export default App
