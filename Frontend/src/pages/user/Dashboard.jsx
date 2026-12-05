
import { ArrowUpRight, Clock3, CheckCircle2, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'

const stats = [
  { label: 'Total Tickets', value: '0', icon: Ticket },
  { label: 'Open', value: '0', icon: Clock3 },
  { label: 'In Progress', value: '0', icon: ArrowUpRight },
  { label: 'Resolved', value: '0', icon: CheckCircle2 },
]

function Dashboard() {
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
          className="inline-flex items-center gap-2 rounded-md bg-[#2864D8] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1F53B9]"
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
              {value}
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

        <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
          <Ticket size={25} className="mb-3 text-[#94A3B8]" />
          <h3 className="text-sm font-medium text-[#172235]">
            No tickets yet
          </h3>
          <p className="mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
            Your support requests will appear here once you create your first ticket.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
