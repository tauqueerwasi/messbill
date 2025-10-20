import React, { useEffect, useState } from 'react'

export default function ViewInventory() {
  const [inventory, setInventory] = useState<any[]>([])

  useEffect(() => {
    setInventory(JSON.parse(localStorage.getItem('inventory') || '[]'))
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">View Inventory</h1>
      <ul>
        {inventory.map((it, i) => (
          <li key={i} className="p-2 border-b">{it.name} — {it.quantity} — ₹{it.price}</li>
        ))}
      </ul>
    </div>
  )
}
