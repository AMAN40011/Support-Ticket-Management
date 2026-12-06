
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Ticket,
  Clock3,
  LoaderCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import API from '../../api/axios'
import toast from 'react-hot-toast'

function AdminDashboard() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  const statusStyles = {
  Open: 'bg-blue-50 text-blue-700',
  'In Progress': 'bg-amber-50 text-amber-700',
  Resolved: 'bg-green-50 text-green-700',
}

const priorityStyles = {
  Low: 'bg-green-50 text-green-700',
  Medium: 'bg-amber-50 text-amber-700',
  High: 'bg-red-50 text-red-700',
}

  // Fetch All Tickets
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await API.get('/ticket/admin/all')
        setTickets(response.data.tickets)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch tickets.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  // Dashboard Statistics
  const stats = [
    {
      title: 'Total Tickets',
      value: tickets.length,
      icon: Ticket,
      description: 'All support requests',
    },
    {
      title: 'Open Tickets',
      value: tickets.filter((ticket) => ticket.status === 'Open').length,
      icon: Clock3,
      description: 'Waiting for review',
    },
    {
      title: 'In Progress',
      value: tickets.filter((ticket) => ticket.status === 'In Progress').length,
      icon: LoaderCircle,
      description: 'Currently being handled',
    },
    {
      title: 'Resolved',
      value: tickets.filter((ticket) => ticket.status === 'Resolved').length,
      icon: CheckCircle2,
      description: 'Successfully completed',
    },
  ]

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-7">
        <p className="mb-2 text-xs font-medium text-[#64748B]">
          ADMIN WORKSPACE / OVERVIEW
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-[#172235]">
          Admin Dashboard
        </h1>

        <p className="mt-1 text-sm text-[#64748B]">
          Monitor and manage support requests across your workspace.
        </p>
      </div>

      {/* Dashboard statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="border border-[#E6E8EC] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#64748B]">
                  {stat.title}
                </p>

                <Icon size={19} className="text-[#64748B]" />
              </div>

              <p className="mt-4 text-3xl font-semibold tracking-tight text-[#172235]">
                {stat.value}
              </p>

              <p className="mt-1 text-xs text-[#94A3B8]">
                {stat.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Recent tickets */}
      <section className="mt-6 border border-[#E6E8EC] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E8EC] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#172235]">
              Recent Tickets
            </h2>

            <p className="mt-1 text-xs text-[#64748B]">
              Latest support requests from all users.
            </p>
          </div>

          <Link
            to="/admin/tickets"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#2864D8] hover:underline"
          >
            View all tickets
            <ArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-[#64748B]">
            Loading tickets...
          </div>
        ) : tickets.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#64748B]">
            No tickets available.
          </div>
        ) : (
          <div className="divide-y divide-[#E6E8EC]">
            {tickets.slice(0, 5).map((ticket) => (
              <div
                key={ticket._id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div>
                  <h3 className="text-sm font-medium text-[#172235]">
                    {ticket.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#64748B]">
                    {ticket.createdBy?.username || 'Unknown User'} ·{' '}
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                </div>

               <div className="flex items-center gap-2">
  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[ticket.priority]}`}>
    {ticket.priority}
  </span>

  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[ticket.status]}`}>
    {ticket.status}
  </span>
</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard
