import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

// Header e Footer aparecem em todas as rotas; só o <Outlet /> muda com a URL
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
