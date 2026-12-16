import { Outlet } from 'react-router'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
        {/* Posizionato qui per mostrare le notifiche in tutte le pagine che
        utilizzano MainLayout */}
        <ToastContainer />
      </main>
      <Footer />
    </>
  )
}
export default MainLayout
