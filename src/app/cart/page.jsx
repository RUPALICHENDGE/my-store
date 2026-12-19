"use client"

import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const { cart, cartTotal, darkMode, updateQty, removeFromCart, saveMonthlyList, t } = useCart()
  const router = useRouter()

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"

  return (
    <div className={`min-h-screen p-4 sm:p-10 overflow-x-hidden ${bg}`}>

      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-6 sm:mb-10">🛒 Your Cart</h1>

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
  <div
    key={item.id}
    className={`${cardBg} rounded-2xl shadow-lg p-4 flex flex-col sm:flex-row sm:items-center gap-4`}
  >
    {/* फोटो + नाव + किंमत */}
    <div className="flex items-center gap-4 flex-1 min-w-0">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0"
      />
      <div className="min-w-0">
        <h2 className="text-lg sm:text-xl font-bold truncate">{item.name}</h2>
        <p className="text-green-600 font-bold">₹{item.price}</p>
      </div>
    </div>

    {/* qty + एकूण किंमत + Remove */}
    <div className="flex items-center justify-between sm:justify-end gap-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => updateQty(item.id, -1)}
          className="bg-gray-200 text-black w-9 h-9 rounded-full font-bold"
        >
          -
        </button>
        <span className="font-bold w-6 text-center">{item.qty}</span>
        <button
          onClick={() => updateQty(item.id, 1)}
          className="bg-green-600 text-white w-9 h-9 rounded-full font-bold"
        >
          +
        </button>
      </div>

      <p className="font-bold text-lg w-16 text-right">₹{item.price * item.qty}</p>

      <button
        onClick={() => removeFromCart(item.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl font-bold text-sm"
      >
        Remove
      </button>
    </div>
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
              <button
                 onClick={saveMonthlyList}
                 className="mt-3 bg-yellow-400 hover:bg-yellow-500 text-black w-full py-3 rounded-xl font-bold duration-300"
                >
              📝 {t("save_as_list")}
             </button>
          </div>

        </div>
      )}
    </div>
  )
}