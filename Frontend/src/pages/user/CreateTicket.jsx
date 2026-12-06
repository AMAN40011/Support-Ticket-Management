import toast from 'react-hot-toast'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../../api/axios'
import { ArrowLeft, Send } from 'lucide-react'

function CreateTicket() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
  })
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  async function handleSubmit(event) {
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

    try {
        const response = await API.post('/ticket/create', formData)

        toast.success(response.data.message || 'Ticket created successfully!')

        setFormData({
            title: '',
            description: '',
            priority: 'Medium',
        })

        navigate('/tickets')

    } catch (error) {
        toast.error(
            error.response?.data?.message || 'Unable to create ticket. Please try again.'
        )
    }
}

  return (
    <div className="w-full max-w-4xl">

      {/* Page heading */}
      <div className="mb-6">
        <Link
          to="/tickets"
          className="mb-5 inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#2864D8]"
        >
          <ArrowLeft size={16} />
          Back to tickets
        </Link>

        <h1 className="text-2xl font-semibold text-[#172235]">
          Create ticket
        </h1>

        <p className="mt-1 text-sm text-[#64748B]">
          Enter the details of your issue below.
        </p>
      </div>

      {/* Ticket form */}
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
              placeholder="Example: Unable to access my account"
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
              placeholder="Explain the issue, what happened and what you expected..."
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
            to="/tickets"
            className="flex h-10 items-center justify-center rounded-md border border-[#DCE1E8] bg-white px-5 text-sm font-medium text-[#475569] hover:bg-[#F1F3F6]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-[#2864D8] px-5 text-sm font-medium text-white hover:bg-[#1F53B9]"
          >
            <Send size={15} />
            Submit ticket
          </button>

        </div>
      </form>

      <p className="mt-3 text-xs text-[#64748B]">
        New tickets are automatically assigned the Open status.
      </p>

    </div>
  )
}

export default CreateTicket
