
import { Bell, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../context/authcontext'

function Topbar({ onMenuClick }) {
  const location = useLocation()
const { user } = useContext(AuthContext)
const isAdminn = user?.role === 'admin'
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#E6E8EC] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-md p-2 text-[#475569] hover:bg-[#F1F3F6] lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-sm font-semibold text-[#172235]">
            {isAdmin ? 'Admin Workspace' : 'Support Workspace'}
          </h2>

          <p className="text-[11px] text-[#94A3B8]">
            {isAdmin ? 'Manage all support requests' : 'Manage your support requests'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="text-[#64748B] hover:text-[#172235]"
        >
          <Bell size={19} />
        </button>

        <div className="flex items-center gap-2 border-l border-[#E6E8EC] pl-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF0FC] text-xs font-semibold text-[#2864D8]">
           {user?.username?.charAt(0).toUpperCase() || 'U'}
          </div>

          <span className="hidden text-xs font-medium text-[#172235] sm:block">
           {user?.username || 'User'}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Topbar
