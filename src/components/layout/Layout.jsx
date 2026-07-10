import { Outlet, useLocation } from 'react-router-dom'
import Background from './Background'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import SeoHead from '../seo/SeoHead'
import { getSeoForPath } from '../../data/seoPages'

export default function Layout() {
  const { pathname } = useLocation()
  const seo = getSeoForPath(pathname)

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ScrollToTop />
      <Background />
      <Navbar />
      <Outlet />
      <Footer />
      <script
  src="https://trakr-labs-widget.vercel.app/trakr-widget.js"
  data-project-key="test-project-6f7807735d6e95232c9836aea2a2db22334a78cfc01de527360a2e9433cd5514"
  data-widget-secret="whsec_DeJCPlJbKKIJAwwIgCyWWx6NXEcZgnCvTlr_eLJ9MeM"
  data-api-url="https://api.trakrlabs.com"
  async
></script>
    </>
  )
}
