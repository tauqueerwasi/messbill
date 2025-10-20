import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { mockAuth } from '../auth/mockAuth'
import { useAuth } from '../auth/AuthContext'

type FormData = { username: string; password: string; confirm: string }

const schema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().min(6, 'Minimum 6 chars').required('Password is required'),
  confirm: yup.string().oneOf([yup.ref('password')], 'Passwords must match')
})

export default function SignupPage() {
  // NOTE: casting resolver to `any` here to keep the demo typing simple
  const { register, handleSubmit, formState } = useForm<FormData>({ resolver: yupResolver(schema) as any })
  const navigate = useNavigate()
  const auth = useAuth()

  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState<string | null>(null)

  const onSubmit = async (data: FormData) => {
    setError(null)
    setSuccess(null)
    try {
      const username = data.username.trim()
      await mockAuth.register(username, data.password)
      // auto login on signup
      await auth.login(username, data.password)
      setSuccess('Account created — redirecting...')
      navigate('/', { replace: true })
    } catch (err: any) {
      setError(err.message || 'Signup failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-400">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md p-8 bg-white/90 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        <label className="block mb-2">Username</label>
        <input className="w-full p-2 border rounded mb-2" {...register('username')} />
        {formState.errors.username && <p className="text-sm text-red-600">{formState.errors.username.message}</p>}

        <label className="block mb-2">Password</label>
        <input type="password" className="w-full p-2 border rounded mb-2" {...register('password')} />
        {formState.errors.password && <p className="text-sm text-red-600">{formState.errors.password.message}</p>}

        <label className="block mb-2">Confirm Password</label>
        <input type="password" className="w-full p-2 border rounded mb-2" {...register('confirm')} />
        {formState.errors.confirm && <p className="text-sm text-red-600">{formState.errors.confirm.message}</p>}

  <button type="submit" className="w-full mt-4 bg-primary text-white py-2 rounded">Sign Up</button>

  {error && <div role="alert" className="mt-3 text-sm text-red-600">{error}</div>}
  {success && <div role="status" className="mt-3 text-sm text-green-600">{success}</div>}
      </form>
    </div>
  )
}
