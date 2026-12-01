import { Navigate, Route, Routes } from 'react-router-dom'
import { getToken } from './lib/api'
import { AdminLayout } from './components/AdminLayout'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { BookingsPage } from './pages/BookingsPage'
import { EnquiriesPage } from './pages/EnquiriesPage'
import { ServicesPage } from './pages/ServicesPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { ContentPage } from './pages/ContentPage'
import { SystemsPage } from './pages/SystemsPage'

function Private({ children }: { children: React.ReactNode }) {
  if (!getToken()) return <Navigate to="/login" replace />
  return children
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <Private>
            <AdminLayout />
          </Private>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="enquiries" element={<EnquiriesPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="articles" element={<ArticlesPage />} />
        <Route path="content" element={<ContentPage />} />
        <Route path="systems" element={<SystemsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
