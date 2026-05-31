"use client"

import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, darkMode } = useCart()
  const router = useRouter()

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"

  return (
    <div className={`min-h-screen p-10 ${bg}`}>

      <h1 className="text-4xl font-bold text-center mb-10">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-2xl text-gray-500">Cart is empty!</p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">

          {/* Cart Items */}
          <div className="flex flex-col gap-6">
            {cart.map((item) => (
              <div key={item.id} className={`flex items-center gap-6 p-5 rounded-2xl shadow-lg ${cardBg}`}>

                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />

                <div className="flex-1">
                  <h2 className="text-xl font-bold">{item.name}</h2>
                  <p className="text-green-600 font-bold text-lg">₹{item.price}</p>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="bg-gray-200 text-black w-9 h-9 rounded-full font-bold text-xl hover:bg-gray-300"
                  >-</button>
                  <span className="text-xl font-bold">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="bg-green-600 text-white w-9 h-9 rounded-full font-bold text-xl hover:bg-green-700"
                  >+</button>
                </div>

                {/* Item Total */}
                <p className="text-lg font-bold w-20 text-right">₹{item.price * item.qty}</p>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold"
                >
                  Remove
                </button>

              </div>
            ))}
          </div>

          {/* Total & Checkout */}
          <div className={`mt-8 p-6 rounded-2xl shadow-lg ${cardBg}`}>
            <div className="flex justify-between items-center text-2xl font-bold">
              <span>Total:</span>
              <span className="text-green-600">₹{cartTotal}</span>
            </div>
            <button
              onClick={() => router.push("/checkout")}
              className="mt-6 bg-green-600 hover:bg-green-700 text-white w-full py-4 rounded-xl text-xl font-bold duration-300"
            >
              Proceed to Checkout 🎉
            </button>
            <button
              onClick={() => router.push("/")}
              className="mt-3 bg-gray-200 hover:bg-gray-300 text-black w-full py-3 rounded-xl font-bold duration-300"
            >
              Continue Shopping
            </button>
          </div>

        </div>
      )}
    </div>
  )
}