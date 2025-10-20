import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
type FormData = {
  username: string
  password: string
}
const schema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
})
export default function LoginPage() {
  const { register, handleSubmit, formState } = useForm<FormData>({ resolver: yupResolver(schema) })
  const auth = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const from = (location.state as any)?.from?.pathname || '/'
  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null
    if (saved) setTheme(saved)
    else setTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  const onSubmit = async (data: FormData) => {
    setErrorMsg(null)
    try {
      const username = data.username.trim()
      const password = data.password
      await auth.login(username, password)
      navigate(from, { replace: true })
    } catch (err: any) {
      setErrorMsg(err?.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-400 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700">
      <div className="absolute top-4 right-4">
        <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 rounded bg-white/20 text-white dark:bg-black/30">
          {theme === 'dark' ? '🌞' : '🌙'}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md p-8 bg-white/90 dark:bg-slate-900/90 rounded-2xl shadow-lg backdrop-blur">
        <div className="text-center mb-4">
          <div className="text-4xl text-primary mb-2">🛏️</div>
          <h2 className="text-2xl font-bold">Hostel Login</h2>
        </div>

        <label className="block mb-2 text-sm font-medium">Username</label>
        <input aria-label="username" className="w-full p-3 mb-2 rounded border" {...register('username')} />
        {formState.errors.username && <p className="text-sm text-red-600">{formState.errors.username.message}</p>}

        <label className="block mt-3 mb-2 text-sm font-medium">Password</label>
        <input type="password" aria-label="password" className="w-full p-3 mb-2 rounded border" {...register('password')} />
        {formState.errors.password && <p className="text-sm text-red-600">{formState.errors.password.message}</p>}

  <button type="submit" className="w-full mt-4 bg-primary text-white py-3 rounded-md">Login</button>

  {errorMsg && <div role="alert" className="mt-3 text-sm text-red-600">{errorMsg}</div>}

        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">Use <b>admin</b> / <b>password</b> for demo</p>

        <div className="mt-4 text-center">
          <a href="/signup" className="text-sm text-blue-600 hover:underline">Create an account</a>
        </div>
      </form>
    </div>
  )
}
