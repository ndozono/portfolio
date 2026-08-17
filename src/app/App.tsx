import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { ErrorBoundary } from './ErrorBoundary'
import { Spinner } from '../components/ui'

// Route-level code splitting: each page is its own chunk, fetched on demand.
const Home = lazy(() => import('../pages/Home'))
const Experience = lazy(() => import('../pages/Experience'))
const CaseStudies = lazy(() => import('../pages/CaseStudies'))
const CaseStudyDetail = lazy(() => import('../pages/CaseStudyDetail'))
const Contact = lazy(() => import('../pages/Contact'))
const Diagnostics = lazy(() => import('../pages/Diagnostics'))
const NotFound = lazy(() => import('../pages/NotFound'))
const Playground = lazy(() => import('../features/playground/PlaygroundLayout'))
const ComponentLab = lazy(() => import('../features/playground/labs/ComponentLab'))
const StateLab = lazy(() => import('../features/playground/labs/StateLab'))
const AccessibilityLab = lazy(() => import('../features/playground/labs/AccessibilityLab'))
const PerformanceLab = lazy(() => import('../features/playground/labs/PerformanceLab'))
const ErrorLab = lazy(() => import('../features/playground/labs/ErrorLab'))
const ArchitectureLab = lazy(() => import('../features/playground/labs/ArchitectureLab'))
const DecisionsLab = lazy(() => import('../features/playground/labs/DecisionsLab'))
const TestingLab = lazy(() => import('../features/playground/labs/TestingLab'))
const ResponsiveLab = lazy(() => import('../features/playground/labs/ResponsiveLab'))

/** Reset scroll + focus on navigation so keyboard/SR users land at the top. */
function RouteChangeEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus()
  }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <Spinner label="Loading page" />
      <span className="muted">Loading…</span>
    </div>
  )
}

export function App() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/diagnostics" element={<Diagnostics />} />
              <Route path="/playground" element={<Playground />}>
                <Route index element={<ComponentLab />} />
                <Route path="components" element={<ComponentLab />} />
                <Route path="states" element={<StateLab />} />
                <Route path="accessibility" element={<AccessibilityLab />} />
                <Route path="performance" element={<PerformanceLab />} />
                <Route path="errors" element={<ErrorLab />} />
                <Route path="architecture" element={<ArchitectureLab />} />
                <Route path="decisions" element={<DecisionsLab />} />
                <Route path="testing" element={<TestingLab />} />
                <Route path="responsive" element={<ResponsiveLab />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <RouteChangeEffects />
    </>
  )
}
