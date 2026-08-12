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
    </>
  )
}
