
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Ticket, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import API from '../../api/axios'

function AdminTickets() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [priority, setPriority] = useState('All')

  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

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

  // Update Ticket Status
  async function handleStatusChange(ticketId, newStatus) {
    try {
      const response = await API.post(
        `/ticket/admin/status/${ticketId}`,
        { status: newStatus }
      )

      setTickets(
        tickets.map((ticket) =>
          ticket._id === ticketId
            ? { ...ticket, status: newStatus }
            : ticket
        )
      )

      toast.success(response.data.message || 'Ticket status updated.')
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to update ticket status.'
      )
    }
  }

  // Search and Filter Tickets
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

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-7">
        <p className="mb-2 text-xs font-medium text-[#64748B]">
          ADMIN WORKSPACE / TICKETS
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-[#172235]">
          Ticket Management
        </h1>

        <p className="mt-1 text-sm text-[#64748B]">
          View, filter, and manage support requests from all users.
        </p>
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
              placeholder="Search by ticket title..."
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

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-[#F8F9FB]">
              <tr className="text-xs font-medium text-[#64748B]">
                <th className="px-5 py-3">Ticket</th>
                <th className="px-5 py-3">Created by</th>
                <th className="px-5 py-3">Priority</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Created</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket._id} className="border-t border-[#E6E8EC]">
                  <td className="px-5 py-4 text-sm font-medium text-[#172235]">
                    {ticket.title}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#64748B]">
                    {ticket.createdBy?.username || 'Unknown User'}
                  </td>

                  <td className="px-5 py-4">
  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[ticket.priority]}`}>
    {ticket.priority}
  </span>
</td>

                  <td className="px-5 py-4">
                    <select
                      value={ticket.status}
                      onChange={(event) =>
                        handleStatusChange(ticket._id, event.target.value)
                      }
                      className="h-9 rounded-md border border-[#DCE1E8] bg-white px-2 text-xs text-[#334155] outline-none focus:border-[#2864D8]"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td className="px-5 py-4 text-sm text-[#64748B]">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      to={`/admin/tickets/${ticket._id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#2864D8] hover:underline"
                    >
                      <Eye size={15} />
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="divide-y divide-[#E6E8EC] md:hidden">
          {filteredTickets.map((ticket) => (
            <article key={ticket._id} className="space-y-3 p-4">
              <div>
                <h3 className="text-sm font-medium text-[#172235]">
                  {ticket.title}
                </h3>

                <p className="mt-1 text-xs text-[#64748B]">
                  Created by {ticket.createdBy?.username || 'Unknown User'}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-[#64748B]">
                <span>{ticket.priority} priority</span>
                <span>
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <select
                  value={ticket.status}
                  onChange={(event) =>
                    handleStatusChange(ticket._id, event.target.value)
                  }
                  className="h-9 rounded-md border border-[#DCE1E8] bg-white px-2 text-xs text-[#334155] outline-none focus:border-[#2864D8]"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <Link
                  to={`/admin/tickets/${ticket._id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#2864D8]"
                >
                  <Eye size={15} />
                  View ticket
                </Link>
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
              No matching tickets
            </h3>

            <p className="mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminTickets
