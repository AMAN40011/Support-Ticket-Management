
import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/authcontext'
import API from '../../api/axios'
import { Headset, Eye, EyeOff, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'


function Login() {


  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

 async function handleSubmit(event) {
    event.preventDefault()

    if (!formData.email.trim()) {
        return toast.error('Please enter your email address.')
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
        return toast.error('Please enter a valid email address.')
    }

    if (!formData.password) {
        return toast.error('Please enter your password.')
    }

    try {
        const response = await API.post('/user/login', formData)

        setUser(response.data.user)

        toast.success('Login successful!')

        if (response.data.user.role === 'admin') {
            navigate('/admin/dashboard')
        } else {
            navigate('/dashboard')
        }

    } catch (error) {
        toast.error(
            error.response?.data?.message || 'Login failed. Please try again.'
        )
    }
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F7F4] px-4 py-10">
      <div className="w-full max-w-[420px]">
        <Link
          to="/dashboard"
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
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Sign in to access your support workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#334155]"
                >
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs font-medium text-[#2864D8] hover:underline"
                  onClick={() => toast('Password reset will be available soon.')}
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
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

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#2864D8] text-sm font-medium text-white hover:bg-[#1F53B9]"
            >
              Sign in
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-[#2864D8] hover:underline"
            >
              Create account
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

export default Login
