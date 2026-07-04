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
      {/* <script
  src="http://localhost:5173/trakr-widget.js"
  data-project-key="trakr-3b0081f9a46c8a307cc7d4656e61204b37ed0364a44e62f92eb4aa7c932695b3"
  data-widget-secret="whsec_sKdzR5RMNtS3XTI27SIJJAhnYirDgbAe4mN2ZvBv4rk"
  data-api-url="http://localhost:3001"
  async
></script> */}
    </>
  )
}
