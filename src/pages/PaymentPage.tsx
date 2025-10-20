import React, { useState } from 'react'

export default function PaymentPage() {
  const [showToast, setShowToast] = useState(false)

  function paymentDone() {
    setShowToast(true)
    setTimeout(() => setShowToast(false), 4000)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Payments</h1>
      <div className="flex gap-2">
        <button onClick={paymentDone} className="px-4 py-2 bg-blue-600 text-white rounded">Pay via QR</button>
        <button onClick={paymentDone} className="px-4 py-2 bg-green-600 text-white rounded">Pay via Bank</button>
      </div>

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-black text-white p-4 rounded">Payment successful</div>
      )}
    </div>
  )
}
