import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'

// Every route is a child of Layout, so the header and footer are written once.
function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}> {/* shown while a lazy page downloads */}
        <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
export default Layout