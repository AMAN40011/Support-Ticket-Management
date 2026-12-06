
import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import API from '../../api/axios'
import toast from 'react-hot-toast'

function TicketDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await API.get(`/ticket/${id}`)
        setTicket(response.data.ticket)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch ticket.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTicket()
  }, [id])

  const handleDelete = async () => {
  try {
    const response = await API.delete(`/ticket/delete/${id}`)
    toast.success(response.data.message || 'Ticket deleted successfully.')
    navigate('/tickets')
  } catch (error) {
    toast.error(
      error.response?.data?.message || 'Unable to delete ticket.'
    )
  }
}

  if (loading) {
    return <p className="text-sm text-[#64748B]">Loading ticket...</p>
  }

  if (!ticket) {
    return (
      <div className="py-10 text-center">
        <p className="text-sm text-[#64748B]">Ticket not found.</p>
        <Link to="/tickets" className="mt-3 inline-block text-sm text-[#2864D8]">
          Back to tickets
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl">
      <div className="mb-6">
        <Link
          to="/tickets"
          className="mb-5 inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#2864D8]"
        >
          <ArrowLeft size={16} />
          Back to tickets
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-medium text-[#64748B]">
              WORKSPACE / TICKETS / DETAILS
            </p>

            <h1 className="text-2xl font-semibold text-[#172235]">
              {ticket.title}
            </h1>

            <p className="mt-1 text-sm text-[#64748B]">
              Ticket ID: #{ticket._id}
            </p>
          </div>

          {ticket.status === 'Open' && (
            <div className="flex gap-2">
              <Link
                to={`/tickets/${id}/edit`}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#DCE1E8] bg-white px-4 text-sm font-medium text-[#475569] hover:bg-[#F1F3F6]"
              >
                <Pencil size={15} />
                Edit
              </Link>

              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FECACA] bg-white px-4 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="border border-[#E1E5EA] bg-white">
        <div className="border-b border-[#E6E8EC] px-5 py-4 sm:px-6">
          <h2 className="text-sm font-semibold text-[#172235]">
            Ticket information
          </h2>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium text-[#64748B]">
                STATUS
              </p>
              <span className="inline-flex rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                {ticket.status}
              </span>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[#64748B]">
                PRIORITY
              </p>
              <span className="inline-flex rounded-md bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
                {ticket.priority}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-medium text-[#172235]">
              Description
            </h3>
            <p className="whitespace-pre-wrap text-sm leading-6 text-[#64748B]">
              {ticket.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-[#E6E8EC] pt-5 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-xs text-[#64748B]">Created on</p>
              <p className="text-sm font-medium text-[#172235]">
                {new Date(ticket.createdAt).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="mb-1 text-xs text-[#64748B]">Last updated</p>
              <p className="text-sm font-medium text-[#172235]">
                {new Date(ticket.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TicketDetails
