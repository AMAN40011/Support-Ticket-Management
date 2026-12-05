
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Ticket,
  Plus,
  X,Headset
} from 'lucide-react';

const userNavigation = [
  { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { label: 'My Tickets', path: '/tickets', icon: Ticket },
  { label: 'Create Ticket', path: '/tickets/new', icon: Plus },
]

const adminNavigation = [
  { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Manage Tickets', path: '/admin/tickets', icon: Ticket },
]

function Sidebar({ open, onClose }) {
  const location = useLocation()

  const isAdmin = location.pathname.startsWith('/admin')

  const navigation = isAdmin ? adminNavigation : userNavigation

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col bg-[#172235] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2864D8] text-lg font-bold">
              <Headset size={20} />
            </div>

            <div>
              <h1 className="text-[17px] font-semibold">ResolveX</h1>
              <p className="text-[11px] text-slate-400">
                {isAdmin ? 'Admin workspace' : 'Support workspace'}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-md p-2 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            {isAdmin ? 'Administration' : 'Workspace'}
          </p>

          <nav className="space-y-1">
            {navigation.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] ${
                    isActive
                      ? 'bg-[#2864D8] font-medium text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon size={17} strokeWidth={1.8} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-600 text-sm font-medium">
              AP
            </div>

            <div>
              <p className="text-sm font-medium">Account</p>
              <p className="text-xs text-slate-400">
                {isAdmin ? 'Administrator' : 'User workspace'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
