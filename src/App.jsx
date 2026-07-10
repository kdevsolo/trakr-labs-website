import { Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Layout from './components/layout/Layout'
import RenderSignal from './components/layout/RenderSignal'
import HomePage from './pages/HomePage'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import PricingPage from './pages/PricingPage'
import About from './pages/About'
import GettingStarted from './pages/docs/GettingStarted'
import ScreenRecording from './pages/features/ScreenRecording'
import AiTriage from './pages/features/AiTriage'
import CrashReporting from './pages/features/CrashReporting'
import Startups from './pages/use-cases/Startups'
import GitHubIntegration from './pages/integrations/GitHubIntegration'
import TrakrVsMarkerio from './pages/compare/TrakrVsMarkerio'
import TrakrVsUserback from './pages/compare/TrakrVsUserback'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<About />} />
          <Route path="docs/getting-started" element={<GettingStarted />} />
          <Route path="features/screen-recording" element={<ScreenRecording />} />
          <Route path="features/ai-triage" element={<AiTriage />} />
          <Route path="features/crash-reporting" element={<CrashReporting />} />
          <Route path="use-cases/startups" element={<Startups />} />
          <Route path="integrations/github" element={<GitHubIntegration />} />
          <Route path="compare/trakr-vs-markerio" element={<TrakrVsMarkerio />} />
          <Route path="compare/trakr-vs-userback" element={<TrakrVsUserback />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
        </Route>
      </Routes>
      <RenderSignal />
      <Analytics />
    </>
  )
}
