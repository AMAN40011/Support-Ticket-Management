
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../../api/axios'
import { Headset, Eye, EyeOff, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!formData.name.trim()) {
        return toast.error('Please enter your full name.')
    }

    if (!formData.email.trim()) {
        return toast.error('Please enter your email address.')
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
        return toast.error('Please enter a valid email address.')
    }

    if (formData.password.length < 8) {
        return toast.error('Password must contain at least 8 characters.')
    }

    if (formData.password !== formData.confirmPassword) {
        return toast.error('Passwords do not match.')
    }

    try {
        await API.post('/user/register', {
            username: formData.name,
            email: formData.email,
            password: formData.password
        })

        toast.success('Account created successfully!')

        navigate('/login')

    } catch (error) {
        toast.error(
            error.response?.data?.message || 'Registration failed. Please try again.'
        )
    }
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F7F4] px-4 py-10">
      <div className="w-full max-w-[440px]">
        <Link
          to="/login"
          className="mb-8 flex items-center justify-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#2864D8] text-white">
            <Headset size={20} />
          </div>
          <span className="text-xl font-semibold tracking-tight text-[#172235]">
            ResolveX
          </span>
        </Link>

        <div className="border border-[#E6E8EC] bg-white p-6 sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-[#172235]">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Get started with your support workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#334155]"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="h-11 w-full rounded-md border border-[#DCE1E8] px-3 text-sm text-[#172235] outline-none placeholder:text-[#94A3B8] focus:border-[#2864D8]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#334155]"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="h-11 w-full rounded-md border border-[#DCE1E8] px-3 text-sm text-[#172235] outline-none placeholder:text-[#94A3B8] focus:border-[#2864D8]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#334155]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  className="h-11 w-full rounded-md border border-[#DCE1E8] px-3 pr-11 text-sm text-[#172235] outline-none placeholder:text-[#94A3B8] focus:border-[#2864D8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-[#334155]"
              >
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="h-11 w-full rounded-md border border-[#DCE1E8] px-3 pr-11 text-sm text-[#172235] outline-none placeholder:text-[#94A3B8] focus:border-[#2864D8]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#2864D8] text-sm font-medium text-white hover:bg-[#1F53B9]"
            >
              Create account
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-[#2864D8] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#94A3B8]">
          © 2026 ResolveX. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Register
