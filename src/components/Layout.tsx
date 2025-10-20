import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Layout({ children }: { children: React.ReactNode }) {
  const auth = useAuth()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'light'|'dark'>(() => (localStorage.getItem('theme') as 'light'|'dark') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900">
      {/* Sidebar for md+ */}
      <aside className={`w-64 bg-white dark:bg-slate-800 p-4 hidden md:block`}>
        <div className="mb-6 text-xl font-bold">Hostel Admin</div>
        <nav className="flex flex-col gap-2">
          <Link to="/" className="px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
          <Link to="/mess" className="px-3 py-2 rounded hover:bg-gray-100">Mess</Link>
          <Link to="/students" className="px-3 py-2 rounded hover:bg-gray-100">Students</Link>
          <Link to="/inventory" className="px-3 py-2 rounded hover:bg-gray-100">Inventory</Link>
          <Link to="/payments" className="px-3 py-2 rounded hover:bg-gray-100">Payments</Link>
        </nav>
        <div className="mt-6">
          <button onClick={() => { auth.logout(); nav('/login') }} className="px-3 py-2 bg-red-600 text-white rounded">Logout</button>
        </div>
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-slate-800 p-4">
            <div className="mb-4 text-lg font-bold">Hostel Admin</div>
            <nav className="flex flex-col gap-2">
              <Link to="/" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
              <Link to="/mess" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Mess</Link>
              <Link to="/students" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Students</Link>
              <Link to="/inventory" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Inventory</Link>
              <Link to="/payments" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Payments</Link>
            </nav>
            <div className="mt-6">
              <button onClick={() => { auth.logout(); nav('/login') }} className="px-3 py-2 bg-red-600 text-white rounded">Logout</button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 p-6">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button className="md:hidden px-2 py-1 rounded bg-gray-200 dark:bg-slate-700" onClick={() => setOpen(true)} aria-label="Open menu">☰</button>
            <div className="text-lg font-semibold">Dashboard</div>
          </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} className="px-2 py-1 rounded bg-gray-200 dark:bg-slate-700">{theme === 'dark' ? '🌞' : '🌙'}</button>
                <div className="text-sm text-gray-600 dark:text-gray-300">{auth.user?.username}</div>
              </div>
        </header>

        {children}
      </main>
    </div>
  )
}
