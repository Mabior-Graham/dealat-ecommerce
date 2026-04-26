'use client'

import { useState } from 'react'
import { apiFetch } from '@/lib/api'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(form),
      })

      router.push('/login')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input name="full_name" placeholder="Full Name"
          onChange={handleChange}
          className="w-full border p-2 rounded" />

        <input name="phone" placeholder="Phone"
          onChange={handleChange}
          className="w-full border p-2 rounded" />

        <input name="email" type="email" placeholder="Email"
          onChange={handleChange}
          className="w-full border p-2 rounded" />

        <input name="password" type="password" placeholder="Password"
          onChange={handleChange}
          className="w-full border p-2 rounded" />

        {error && <p className="text-red-500">{error}</p>}

        <button
          disabled={loading}
          className="w-full bg-black text-white p-2 rounded"
        >
          {loading ? 'Creating...' : 'Sign Up'}
        </button>
      </form>
    </div>
  )
}