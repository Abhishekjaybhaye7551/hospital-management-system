import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import store from './store'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PatientManagement from './pages/PatientManagement'
import PatientProfile from './pages/PatientProfile'
import DoctorManagement from './pages/DoctorManagement'
import AppointmentManagement from './pages/AppointmentManagement'
import BillingPayments from './pages/BillingPayments'
import PharmacyModule from './pages/PharmacyModule'
import LaboratoryModule from './pages/LaboratoryModule'
import BedWardManagement from './pages/BedWardManagement'
import StaffManagement from './pages/StaffManagement'
import NotFound from './pages/NotFound'

// Components
import ProtectedRoute from './components/common/ProtectedRoute'
import MainLayout from './layouts/MainLayout'

// Hooks
import { useAuth } from './hooks/useAuth'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    },
  },
})

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true'
  })

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', isDarkMode)
  }, [isDarkMode])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Toaster position="top-right" />
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />}>
                <Route path="/" element={<Dashboard />} />
                
                {/* Patient Management Routes */}
                <Route path="/patients" element={<PatientManagement />} />
                <Route path="/patients/:id" element={<PatientProfile />} />
                
                {/* Doctor Management */}
                <Route path="/doctors" element={<DoctorManagement />} />
                
                {/* Appointment Management */}
                <Route path="/appointments" element={<AppointmentManagement />} />
                
                {/* Billing & Payments */}
                <Route path="/billing" element={<BillingPayments />} />
                
                {/* Pharmacy */}
                <Route path="/pharmacy" element={<PharmacyModule />} />
                
                {/* Laboratory */}
                <Route path="/laboratory" element={<LaboratoryModule />} />
                
                {/* Bed & Ward Management */}
                <Route path="/beds" element={<BedWardManagement />} />
                
                {/* Staff Management */}
                <Route path="/staff" element={<StaffManagement />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </QueryClientProvider>
    </Provider>
  )
}

export default App
