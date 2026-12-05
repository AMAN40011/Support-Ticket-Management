
import { Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AdminTicketDetails from './pages/admin/AdminTicketDetails'
import AppLayout from './components/layout/AppLayout'

import Dashboard from './pages/user/Dashboard'
import MyTickets from './pages/user/MyTickets'
import CreateTicket from './pages/user/CreateTicket'
import TicketDetails from './pages/user/TicketDetails'
import EditTicket from './pages/user/EditTicket'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTickets from './pages/admin/AdminTickets'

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
        {/* Pages with Sidebar and Topbar */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* User pages */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tickets" element={<MyTickets />} />
          <Route path="/tickets/new" element={<CreateTicket />} />

          {/* Admin pages */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/tickets" element={<AdminTickets />} />
          <Route path="/admin/tickets/:id" element={<AdminTicketDetails />} />
          <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route path="/tickets/:id/edit" element={<EditTicket />} />
        </Route>

        {/* Pages without Sidebar and Topbar */}
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  )
}

export default App
