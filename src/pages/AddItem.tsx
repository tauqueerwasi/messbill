import React, { useState } from 'react'

export default function AddItem() {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(0)
  const [price, setPrice] = useState(0)

  const save = () => {
    const inv = JSON.parse(localStorage.getItem('inventory') || '[]')
    const existing = inv.find((i: any) => i.name.toLowerCase() === name.toLowerCase())
    if (existing) {
      existing.quantity += quantity
      existing.price = price
    } else {
      inv.push({ name, quantity, price })
    }
    localStorage.setItem('inventory', JSON.stringify(inv))
    alert('Item saved')
  }

  return (
    <div className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Add / Update Item</h1>
      <label className="block mb-2">Item Name</label>
      <input className="border p-2 mb-2 w-full" value={name} onChange={(e) => setName(e.target.value)} />

      <label className="block mb-2">Quantity</label>
      <input type="number" className="border p-2 mb-2 w-full" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value || '0'))} />

      <label className="block mb-2">Price</label>
      <input type="number" className="border p-2 mb-2 w-full" value={price} onChange={(e) => setPrice(parseFloat(e.target.value || '0'))} />

      <div className="flex gap-2">
        <button onClick={save} className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
        <button onClick={() => { localStorage.removeItem('draft'); alert('Draft cleared') }} className="px-4 py-2 bg-gray-200 rounded">Clear Draft</button>
      </div>
    </div>
  )
}
