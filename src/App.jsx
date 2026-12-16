import { BrowserRouter, Routes, Route } from 'react-router'
import DashboardPage from './pages/DashboardPage.jsx'
import InventoryPage from './pages/InventoryPage.jsx'
import ClientsPage from './pages/ClientsPage.jsx'
import ClientDetailPage from './pages/ClientDetailPage.jsx'
import ClientNewPage from './pages/ClientNewPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import ClientEditPage from './pages/ClientEditPage.jsx'
import { withAuthenticationRequired } from '@auth0/auth0-react'
import ProductNewPage from './pages/ProductNewPage.jsx'
// l'URL si può scrivere a mano, quindi da sloggato reindirizza al login
const ProtectedClientNewPage = withAuthenticationRequired(ClientNewPage)
const ProtectedClientEditPage = withAuthenticationRequired(ClientEditPage)
const ProtectedProductNewPage = withAuthenticationRequired(ProductNewPage)

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="magazzino" element={<InventoryPage />} />
          <Route path="magazzino/nuovo" element={<ProtectedProductNewPage />} />
          <Route path="clienti" element={<ClientsPage />} />
          <Route path="clienti/:id" element={<ClientDetailPage />} />
          <Route path="clienti/nuovo" element={<ProtectedClientNewPage />} />
          <Route path="clienti/:id/modifica" element={<ProtectedClientEditPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App
