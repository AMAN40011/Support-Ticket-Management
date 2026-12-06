
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock3, User, CalendarDays } from 'lucide-react'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import API from '../../api/axios'

function AdminTicketDetails() {
  const { id } = useParams()

  const [ticket, setTicket] = useState(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  
  const priorityStyles = {
  Low: 'bg-green-50 text-green-700',
  Medium: 'bg-amber-50 text-amber-700',
  High: 'bg-red-50 text-red-700',
}


  // Fetch Ticket Details
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await API.get(`/ticket/${id}`)

        setTicket(response.data.ticket)
        setStatus(response.data.ticket.status)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch ticket details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTicket()
  }, [id])

  // Update Ticket Status
  async function handleStatusChange(event) {
    const newStatus = event.target.value

    try {
      const response = await API.post(
        `/ticket/admin/status/${id}`,
        { status: newStatus }
      )

      setStatus(newStatus)
      setTicket({ ...ticket, status: newStatus })

      toast.success(response.data.message || 'Ticket status updated.')
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to update ticket status.'
      )
    }
  }

  const statusStyles = {
    Open: 'bg-blue-50 text-blue-700',
    'In Progress': 'bg-amber-50 text-amber-700',
    Resolved: 'bg-green-50 text-green-700',
  }

  if (loading) {
    return (
      <div className="py-10 text-center text-sm text-slate-500">
        Loading ticket details...
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="space-y-4">
        <Link
          to="/admin/tickets"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Manage Tickets
        </Link>

        <p className="text-sm text-slate-500">Ticket not found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/admin/tickets"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Manage Tickets
        </Link>

        <h1 className="text-2xl font-semibold text-[#172235]">
          Ticket Details
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review the request and manage its status.
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">
              TICKET #{ticket._id}
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#172235]">
              {ticket.title}
            </h2>

            <span
              className={`mt-3 inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
            >
              {status}
            </span>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Update Status
            </label>

            <select
              value={status}
              onChange={handleStatusChange}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-44"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 border-b border-slate-200 p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <User size={18} className="text-slate-400" />

            <div>
              <p className="text-xs text-slate-400">Created By</p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {ticket.createdBy?.username || 'Unknown User'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 size={18} className="text-slate-400" />

           <div>
  <p className="text-xs text-slate-400">Priority</p>
  <span className={`mt-1 inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[ticket.priority]}`}>
    {ticket.priority}
  </span>
</div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays size={18} className="text-slate-400" />

            <div>
              <p className="text-xs text-slate-400">Created At</p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {new Date(ticket.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-sm font-semibold text-[#172235]">
            Issue Description
          </h3>

          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
            {ticket.description}
          </p>

          <p className="mt-5 text-xs text-slate-400">
            Last Updated: {new Date(ticket.updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminTicketDetails
