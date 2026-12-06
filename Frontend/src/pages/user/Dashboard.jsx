
import { useState, useEffect } from 'react'
import { ArrowUpRight, Clock3, CheckCircle2, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'
import API from '../../api/axios'
import toast from 'react-hot-toast'

function Dashboard() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch Logged-in User's Tickets
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await API.get('/ticket/my-tickets')
        setTickets(response.data.tickets)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch your tickets.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  // Calculate Ticket Statistics
  const stats = [
    { label: 'Total Tickets', value: tickets.length, icon: Ticket },
    {
      label: 'Open',
      value: tickets.filter((ticket) => ticket.status === 'Open').length,
      icon: Clock3,
    },
    {
      label: 'In Progress',
      value: tickets.filter((ticket) => ticket.status === 'In Progress').length,
      icon: ArrowUpRight,
    },
    {
      label: 'Resolved',
      value: tickets.filter((ticket) => ticket.status === 'Resolved').length,
      icon: CheckCircle2,
    },
  ]

  const recentTickets = tickets.slice(0, 5)

  const statusStyles = {
    Open: 'bg-blue-50 text-blue-700',
    'In Progress': 'bg-amber-50 text-amber-700',
    Resolved: 'bg-green-50 text-green-700',
  }

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium text-[#64748B]">
            WORKSPACE / OVERVIEW
          </p>

          <h1 className="text-[26px] font-semibold tracking-tight text-[#172235]">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-[#64748B]">
            Track your support requests and their progress.
          </p>
        </div>

        <Link
  to="/tickets/new"
  className="inline-flex items-center gap-2 rounded-md bg-[#2864D8] px-4 py-2.5 text-sm font-medium !text-white transition"
>
  <Ticket size={16} />
  Create ticket
</Link>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="border border-[#E6E8EC] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#64748B]">{label}</p>

              <Icon size={18} className="text-[#64748B]" strokeWidth={1.8} />
            </div>

            <p className="mt-4 text-3xl font-semibold text-[#172235]">
              {loading ? '—' : value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-8 border border-[#E6E8EC] bg-white">
        <div className="flex items-center justify-between border-b border-[#E6E8EC] px-6 py-5">
          <div>
            <h2 className="text-sm font-semibold text-[#172235]">
              Recent tickets
            </h2>

            <p className="mt-1 text-xs text-[#64748B]">
              Your latest support requests
            </p>
          </div>

          <Link
            to="/tickets"
            className="text-xs font-medium text-[#2864D8] hover:underline"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center text-sm text-[#64748B]">
            Loading tickets...
          </div>
        ) : recentTickets.length === 0 ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
            <Ticket size={25} className="mb-3 text-[#94A3B8]" />

            <h3 className="text-sm font-medium text-[#172235]">
              No tickets yet
            </h3>

            <p className="mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
              Your support requests will appear here once you create your first ticket.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E6E8EC]">
            {recentTickets.map((ticket) => (
              <Link
                key={ticket._id}
                to={`/tickets/${ticket._id}`}
                className="flex flex-col gap-3 px-6 py-4 transition hover:bg-[#F8F9FB] sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-sm font-medium text-[#172235]">
                    {ticket.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#64748B]">
                    {ticket.priority} priority ·{' '}
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[ticket.status]}`}
                >
                  {ticket.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard
