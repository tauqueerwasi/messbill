import React, { useEffect, useState } from 'react'

export default function UpdateItems() {
  const [inventory, setInventory] = useState<any[]>([])
  const [name, setName] = useState('')

  useEffect(() => {
    const inv = JSON.parse(localStorage.getItem('inventory') || '[]')
    setInventory(inv)
    if (inv[0]) setName(inv[0].name)
  }, [])

  function save() {
    const inv = [...inventory]
    if (inv[0]) inv[0].name = name
    localStorage.setItem('inventory', JSON.stringify(inv))
    alert('Updated first item')
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Update Items</h1>
      <input className="border p-2 w-full mb-2" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={save} className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
    </div>
  )
}
