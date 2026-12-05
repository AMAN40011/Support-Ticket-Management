
import { Link } from 'react-router-dom'
import {
  Ticket,
  Clock3,
  LoaderCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'

function AdminDashboard() {
  // Temporary sample tickets for dashboard testing.
  const tickets = [
    {
      _id: '101',
      title: 'Unable to access my account',
      createdBy: 'Rahul Sharma',
      priority: 'High',
      status: 'Open',
      createdAt: 'Dec 04, 2026',
    },
    {
      _id: '102',
      title: 'Payment issue with subscription',
      createdBy: 'Priya Patel',
      priority: 'Medium',
      status: 'In Progress',
      createdAt: 'Dec 03, 2026',
    },
    {
      _id: '103',
      title: 'Unable to update profile',
      createdBy: 'Amit Kumar',
      priority: 'Low',
      status: 'Resolved',
      createdAt: 'Dec 02, 2026',
    },
  ]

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

        <div className="divide-y divide-[#E6E8EC]">
          {tickets.map((ticket) => (
            <div
              key={ticket._id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
            >
              <div>
                <h3 className="text-sm font-medium text-[#172235]">
                  {ticket.title}
                </h3>

                <p className="mt-1 text-xs text-[#64748B]">
                  {ticket.createdBy} · {ticket.createdAt}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-[#64748B]">
                  {ticket.priority}
                </span>

                <span className="rounded-md bg-[#F1F3F6] px-2.5 py-1 text-xs font-medium text-[#475569]">
                  {ticket.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard
