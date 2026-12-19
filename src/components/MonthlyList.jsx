"use client"

import { useCart } from "@/context/CartContext"

export default function MonthlyList() {
  const { savedList, saveMonthlyList, addListToCart, clearMonthlyList, darkMode } = useCart()

  const box = darkMode ? "bg-gray-800" : "bg-white"
  const total = savedList.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
      <div className={`${box} rounded-2xl shadow p-4 sm:p-6`}>
        <h2 className="text-xl sm:text-2xl font-bold">📝 माझी मासिक किराणा यादी</h2>

        {savedList.length === 0 ? (
          <p className="text-gray-500 mt-2">
            Cart मध्ये वस्तू टाका आणि खाली बटण दाबा. पुढच्या महिन्यात एका क्लिकने तीच यादी परत मागवता येईल.
          </p>
        ) : (
          <>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              {savedList.map((i) => (
                <li key={i.id} className="flex justify-between border-b border-gray-200/40 py-1">
                  <span>{i.name} × {i.qty}</span>
                  <span className="text-gray-500">₹{i.price * i.qty}</span>
                </li>
              ))}
            </ul>
            <p className="font-bold text-green-600 mt-3">एकूण: ₹{total}</p>
          </>
        )}

        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          {savedList.length > 0 && (
            <button
              onClick={addListToCart}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-bold"
            >
              🛒 यादी cart मध्ये टाका
            </button>
          )}
          <button
            onClick={saveMonthlyList}
            className="bg-gray-200 hover:bg-gray-300 text-black px-5 py-2 rounded-xl font-bold"
          >
            💾 सध्याचं cart यादी म्हणून सेव्ह करा
          </button>
          {savedList.length > 0 && (
            <button
              onClick={clearMonthlyList}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-bold"
            >
              🗑️ यादी काढा
            </button>
          )}
        </div>
      </div>
    </section>
  )
}