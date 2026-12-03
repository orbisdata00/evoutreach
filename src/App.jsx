import { useEffect } from 'react'
import { IntentProvider } from './intent'
import { initMotion } from './motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Market from './components/Market'
import Flagship from './components/Flagship'
import Solve from './components/Solve'
import Solutions from './components/Solutions'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import UseCases from './components/UseCases'
import Trust from './components/Trust'
import Insights from './components/Insights'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    initMotion()
  }, [])

  return (
    <IntentProvider>
      <Header />
      <main id="top">
        <Hero />
        <Market />
        <Flagship />
        <Solve />
        <Solutions />
        <Services />
        <HowItWorks />
        <UseCases />
        <Trust />
        <Insights />
        <About />
      </main>
      <Contact />
      <Footer />
    </IntentProvider>
  )
}
