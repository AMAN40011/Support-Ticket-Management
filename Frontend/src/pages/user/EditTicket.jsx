
import toast from 'react-hot-toast'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'

// Temporary ticket data until backend integration.
const ticket = {
  _id: '101',
  title: 'Unable to access my account',
  description: 'I am unable to log in to my account. The system displays an invalid credentials message even though my details are correct.',
  priority: 'High',
  status: 'Open',
}

function EditTicket() {
  const { id } = useParams()

  const [formData, setFormData] = useState({
    title: ticket.title,
    description: ticket.description,
    priority: ticket.priority,
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.title.trim()) {
      return toast.error('Please enter a ticket title.')
    }

    if (formData.title.trim().length < 5) {
      return toast.error('Title must contain at least 5 characters.')
    }

    if (!formData.description.trim()) {
      return toast.error('Please describe your issue.')
    }

    if (formData.description.trim().length < 10) {
      return toast.error('Description must contain at least 10 characters.')
    }

    toast.success('Ticket updated successfully!')
  }

  if (!id) {
    return <p className="text-sm text-[#64748B]">Ticket not found.</p>
  }

  if (ticket.status !== 'Open') {
  return (
    <div className="max-w-4xl">
      <Link
        to={`/tickets/${id}`}
        className="mb-5 inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#2864D8]"
      >
        <ArrowLeft size={16} />
        Back to ticket
      </Link>

      <div className="border border-[#E1E5EA] bg-white p-6">
        <h2 className="text-base font-semibold text-[#172235]">
          Ticket cannot be edited
        </h2>

        <p className="mt-2 text-sm text-[#64748B]">
          Only tickets with Open status can be edited.
        </p>
      </div>
    </div>
  )
}

  return (
    <div className="w-full max-w-4xl">

      {/* Page heading */}
      <div className="mb-6">
        <Link
          to={`/tickets/${id}`}
          className="mb-5 inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#2864D8]"
        >
          <ArrowLeft size={16} />
          Back to ticket
        </Link>

        <h1 className="text-2xl font-semibold text-[#172235]">
          Edit ticket
        </h1>

        <p className="mt-1 text-sm text-[#64748B]">
          Update the details of your support request.
        </p>
      </div>

      {/* Edit ticket form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="border border-[#E1E5EA] bg-white"
      >
        <div className="space-y-5 p-5 sm:p-6">

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-[#172235]"
            >
              Ticket title <span className="text-red-500">*</span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              maxLength={120}
              placeholder="Enter ticket title"
              className="h-11 w-full rounded-md border border-[#DCE1E8] px-3 text-sm outline-none focus:border-[#2864D8]"
            />

            <div className="mt-1 flex justify-end">
              <span className="text-xs text-[#94A3B8]">
                {formData.title.length}/120
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-[#172235]"
            >
              Description <span className="text-red-500">*</span>
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              maxLength={2000}
              rows={6}
              placeholder="Describe your issue..."
              className="w-full resize-y rounded-md border border-[#DCE1E8] px-3 py-3 text-sm outline-none focus:border-[#2864D8]"
            />

            <div className="mt-1 flex justify-end">
              <span className="text-xs text-[#94A3B8]">
                {formData.description.length}/2000
              </span>
            </div>
          </div>

          {/* Priority */}
          <div>
            <label
              htmlFor="priority"
              className="mb-2 block text-sm font-medium text-[#172235]"
            >
              Priority <span className="text-red-500">*</span>
            </label>

            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="h-11 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm outline-none focus:border-[#2864D8] sm:w-64"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

        </div>

        {/* Form actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#E6E8EC] bg-[#FAFBFC] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">

          <Link
            to={`/tickets/${id}`}
            className="flex h-10 items-center justify-center rounded-md border border-[#DCE1E8] bg-white px-5 text-sm font-medium text-[#475569] hover:bg-[#F1F3F6]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-[#2864D8] px-5 text-sm font-medium text-white hover:bg-[#1F53B9]"
          >
            <Save size={15} />
            Save changes
          </button>

        </div>
      </form>
    </div>
  )
}

export default EditTicket
