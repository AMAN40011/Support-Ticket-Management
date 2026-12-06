
import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/authcontext'

function ProtectedRoute({ children, role }) {
  const { user, loading } = useContext(AuthContext)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />
    }

    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default ProtectedRoute
