"use client"

import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, darkMode } = useCart()
  const router = useRouter()

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"

  return (
    <div className={`min-h-screen p-10 ${bg}`}>

      <h1 className="text-4xl font-bold text-center mb-10">❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-2xl text-gray-500">Wishlist is empty!</p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className={`flex items-center gap-6 p-5 rounded-2xl shadow-lg ${cardBg}`}>

              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />

              <div className="flex-1">
                <p className="text-sm text-gray-500">{item.category}</p>
                <h2 className="text-xl font-bold">{item.name}</h2>
                <p className="text-green-600 font-bold text-lg">₹{item.price}</p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-bold duration-300"
                >
                  🛒 Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(item)}
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-bold duration-300"
                >
                  ❌ Remove
                </button>
              </div>

            </div>
          ))}

          <button
            onClick={() => router.push("/")}
            className="mt-4 bg-gray-200 hover:bg-gray-300 text-black w-full py-3 rounded-xl font-bold duration-300"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  )
}