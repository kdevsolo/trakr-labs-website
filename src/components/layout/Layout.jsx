import { Outlet } from 'react-router-dom'
import Background from './Background'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <>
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
