"use client"

import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function OrdersPage() {
  const { orders, darkMode,  reorder  } = useCart()
  const router = useRouter()

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"

  return (
    <div className={`min-h-screen p-10 ${bg}`}>

      <h1 className="text-4xl font-bold text-center mb-10">📦 Order History</h1>

      {orders.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-2xl text-gray-500">No orders yet!</p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          {orders.map((order) => (
            <div key={order.id} className={`${cardBg} rounded-2xl shadow-lg p-6`}>

              {/* Order Header */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-gray-500 text-sm">Order ID: #{order.id}</p>
                  <p className="text-gray-500 text-sm">Date: {order.date}</p>
                  {order.deliveryDate && (
                    <p className="text-green-600 text-sm font-semibold mt-1">
                      🚚 Delivery: {order.deliveryDate}, {order.deliverySlot}
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold text-sm">
                    ✅ {order.status}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {order.payment === "cod" ? "💵 Cash on Delivery" : order.payment === "upi" ? "📱 UPI" : "💳 Card"}
                  </span>
                  {order.paymentStatus && (
                    <span className="text-gray-500 text-sm">{order.paymentStatus}</span>
                  )}
                  {order.transactionId && (
                    <span className="text-gray-400 text-xs">Txn: {order.transactionId}</span>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="flex flex-col gap-3 mb-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl" />
                    <div className="flex-1">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-gray-500 text-sm">Qty: {item.qty}</p>
                    </div>
                    <p className="font-bold text-green-600">₹{item.price * item.qty}</p>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className={`border-t pt-4 flex justify-between items-center ${darkMode ? "border-gray-600" : "border-gray-200"}`}>
                <p className="text-gray-500">📍 {order.address}, {order.city}</p>
                <p className="text-xl font-bold text-green-600">Total: ₹{order.total}</p>
              </div>
                <button
                   onClick={() => { reorder(order); router.push("/cart") }}
                   className="mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-bold"
                >
                   🔁 Reorder
               </button>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}