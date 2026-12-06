
import { Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import ProtectedRoute from './components/ProtectedRoute'

import AdminTicketDetails from './pages/admin/AdminTicketDetails'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTickets from './pages/admin/AdminTickets'

import AppLayout from './components/layout/AppLayout'

import Dashboard from './pages/user/Dashboard'
import MyTickets from './pages/user/MyTickets'
import CreateTicket from './pages/user/CreateTicket'
import TicketDetails from './pages/user/TicketDetails'
import EditTicket from './pages/user/EditTicket'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

function App() {
  return (
    <>
      <Toaster
        toastOptions={{
          duration: 3000,
          style: {
            background: '#172235',
            color: '#FFFFFF',
            fontSize: '14px',
            borderRadius: '8px',
          },
        }}
      />

      <Routes>
        {/* Protected Application Pages */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="user">
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets"
            element={
              <ProtectedRoute role="user">
                <MyTickets />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/new"
            element={
              <ProtectedRoute role="user">
                <CreateTicket />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/:id"
            element={
              <ProtectedRoute role="user">
                <TicketDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/:id/edit"
            element={
              <ProtectedRoute role="user">
                <EditTicket />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tickets"
            element={
              <ProtectedRoute role="admin">
                <AdminTickets />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tickets/:id"
            element={
              <ProtectedRoute role="admin">
                <AdminTicketDetails />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
