import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { mockApi } from '../api/mockApi'

type Item = { name: string; quantity: number; price: number }

export default function Inventory() {
  const { data: inventory = [], isLoading } = useQuery(['inventory'], () => mockApi.getInventory())

  if (isLoading) return <div className="p-6">Loading inventory...</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Inventory</h1>
      <div className="mb-4">
        <a href="/inventory/add" className="px-3 py-2 bg-blue-600 text-white rounded">Add Item</a>
      </div>
      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Quantity</th>
            <th className="p-2 text-left">Price</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((it: Item, i: number) => (
            <tr key={i} className="border-t">
              <td className="p-2">{it.name}</td>
              <td className="p-2">{it.quantity}</td>
              <td className="p-2">₹{it.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
