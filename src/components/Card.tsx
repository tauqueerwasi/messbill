import React from 'react'

export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">{children}</div>
}
