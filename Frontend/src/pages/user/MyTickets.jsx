import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, Ticket } from 'lucide-react'
import API from '../../api/axios'
import toast from 'react-hot-toast'

function MyTickets() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [priority, setPriority] = useState('All')

  const [tickets, setTickets] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  const fetchTickets = async () => {
    try {
      const response = await API.get('/ticket/my-tickets')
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



  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      status === 'All' || ticket.status === status

    const matchesPriority =
      priority === 'All' || ticket.priority === priority

    return matchesSearch && matchesStatus && matchesPriority
  })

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

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium text-[#64748B]">
            WORKSPACE / TICKETS
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#172235]">
            My Tickets
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            View and manage your support requests.
          </p>
        </div>

        <Link
          to="/tickets/new"
          className="inline-flex items-center gap-2 rounded-md bg-[#2864D8] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1F53B9]"
        >
          <Plus size={16} />
          Create ticket
        </Link>
      </div>

      <section className="border border-[#E6E8EC] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#E6E8EC] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets..."
              className="h-10 w-full rounded-md border border-[#DCE1E8] pl-9 pr-3 text-sm outline-none focus:border-[#2864D8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-10 min-w-0 rounded-md border border-[#DCE1E8] bg-white px-3 text-sm text-[#475569] outline-none focus:border-[#2864D8]"
            >
              <option value="All">All statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="h-10 min-w-0 rounded-md border border-[#DCE1E8] bg-white px-3 text-sm text-[#475569] outline-none focus:border-[#2864D8]"
            >
              <option value="All">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#F8F9FB]">
              <tr className="text-xs font-medium text-[#64748B]">
                <th className="px-5 py-3">Ticket</th>
                <th className="px-5 py-3">Priority</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket._id} className="border-t border-[#E6E8EC]">
                 <td className="px-5 py-4 text-sm font-medium text-[#172235]">
  <Link
    to={`/tickets/${ticket._id}`}
    className="hover:text-[#2864D8]"
  >
    {ticket.title}
  </Link>
</td>
                 <td className="px-5 py-4 text-sm">
  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[ticket.priority]}`}>
    {ticket.priority}
  </span>
</td>
                  <td className="px-5 py-4 text-sm">
  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[ticket.status]}`}>
    {ticket.status}
  </span>
</td>
                  <td className="px-5 py-4 text-sm text-[#64748B]">
                  {new Date(ticket.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-[#E6E8EC] md:hidden">
          {filteredTickets.map((ticket) => (
            <article key={ticket._id} className="space-y-2 p-4">
              <Link
  to={`/tickets/${ticket._id}`}
  className="text-sm font-medium text-[#172235] hover:text-[#2864D8]"
>
  {ticket.title}
</Link>
             <div className="flex flex-wrap items-center gap-2">
  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[ticket.priority]}`}>
    {ticket.priority}
  </span>

  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[ticket.status]}`}>
    {ticket.status}
  </span>

  <span className="text-xs text-[#64748B]">
    {new Date(ticket.createdAt).toLocaleDateString()}
  </span>
</div>
            </article>
          ))}
        </div>

{loading && (
  <div className="py-10 text-center text-sm text-[#64748B]">
    Loading tickets...
  </div>
)}
       {!loading && filteredTickets.length === 0 && (
          <div className="flex min-h-[230px] flex-col items-center justify-center px-5 py-10 text-center">
            <Ticket size={25} className="mb-3 text-[#94A3B8]" />
            <h3 className="text-sm font-semibold text-[#172235]">
              {search || status !== 'All' || priority !== 'All'
                ? 'No matching tickets'
                : 'No tickets created yet'}
            </h3>
            <p className="mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
              {search || status !== 'All' || priority !== 'All'
                ? 'Try changing your search or filters.'
                : 'Your support requests will appear here after you create your first ticket.'}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

export default MyTickets
