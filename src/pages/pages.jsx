import Hero from '../components/Hero'
import Market from '../components/Market'
import Flagship from '../components/Flagship'
import Solve from '../components/Solve'
import Solutions from '../components/Solutions'
import Services from '../components/Services'
import HowItWorks from '../components/HowItWorks'
import UseCases from '../components/UseCases'
import Trust from '../components/Trust'
import Blogs from '../components/Blogs'
import About from '../components/About'
import Contact from '../components/Contact'
import LegalHub from '../legal/LegalHub'
import LegalPage from '../legal/LegalPage'
import { Navigate } from 'react-router-dom'
import LegalCombined from '../legal/LegalCombined'
import { COMBINED, POLICIES, combinedHref, policyPath } from '../legal/policies'

// Each page is a <main id="top"> of the same section components used on the single page.
const page = (...sections) => () => (
  <main id="top">
    {sections.map((S, i) => <S key={i} />)}
  </main>
)

export const ROUTES = [
  { path: '/', title: 'EVOutreach', element: page(Hero, Market, Solutions) },
  { path: '/location-for-ev-charger', title: 'Location for EV Charger | EVOutreach', element: page(Flagship, Solve) },
  { path: '/solutions', title: 'Solutions | EVOutreach', element: page(Solutions, UseCases) },
  { path: '/services', title: 'Services | EVOutreach', element: page(Services) },
  { path: '/how-it-works', title: 'How it works | EVOutreach', element: page(HowItWorks, Trust) },
  { path: '/blogs', title: 'Blogs | EVOutreach', element: page(Blogs) },
  { path: '/about', title: 'About | EVOutreach', element: page(About) },
  { path: '/submit-location', title: 'Submit a Location | EVOutreach', element: page(Contact) },
  // The old Contact page address now opens the enquiry form page.
  { path: '/contact', title: 'Submit a Location | EVOutreach', element: () => <Navigate to="/submit-location" replace /> },
  { path: '/legal', title: 'Legal & Compliance | EVOutreach', element: LegalHub,
    description: 'Legal and compliance information for EVOutreach, a business brand of Auxilio Ventures Private Limited: privacy, terms, disclaimers and corporate details.' },
  ...POLICIES.filter((p) => !p.combined).map((p) => ({
    path: policyPath(p.slug),
    title: p.title + ' | EVOutreach',
    description: p.description,
    element: () => <LegalPage slug={p.slug} />,
  })),
  { path: COMBINED.path, title: COMBINED.title + ' | EVOutreach', description: COMBINED.description, element: LegalCombined },
  // The eight policies on the combined page keep their old addresses as redirects to their section.
  ...POLICIES.filter((p) => p.combined).map((p) => ({
    path: policyPath(p.slug),
    title: COMBINED.title + ' | EVOutreach',
    description: COMBINED.description,
    element: () => <Navigate to={combinedHref(p.slug)} replace />,
  })),
]
