import { lazy, Suspense } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'

const PlatformSuite = lazy(() => import('./components/PlatformSuite'))
const RehearsalWalkthrough = lazy(() => import('./components/RehearsalWalkthrough'))
const StokesShowcase = lazy(() => import('./components/StokesShowcase'))
const EthicsArchitecture = lazy(() => import('./components/EthicsArchitecture'))
const Faq = lazy(() => import('./components/Faq'))
const FinalCta = lazy(() => import('./components/FinalCta'))

export default function App() {
  return (
    <div data-theme="legal">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Suspense fallback={null}>
          <PlatformSuite />
          <RehearsalWalkthrough />
          <StokesShowcase />
          <EthicsArchitecture />
          <Faq />
          <FinalCta />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
