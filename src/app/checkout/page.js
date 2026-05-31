"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const { cart, cartTotal, darkMode, placeOrder } = useCart()
  const router = useRouter()

  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pincode: "" })
  const [payment, setPayment] = useState("cod")
  const [errors, setErrors] = useState({})
  const [orderPlaced, setOrderPlaced] = useState(false)

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"
  const inputClass = `w-full border px-4 py-3 rounded-xl outline-none ${darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"}`

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = "Name required"
    if (!form.phone.trim() || form.phone.length !== 10) newErrors.phone = "Valid 10-digit phone required"
    if (!form.address.trim()) newErrors.address = "Address required"
    if (!form.city.trim()) newErrors.city = "City required"
    if (!form.pincode.trim() || form.pincode.length !== 6) newErrors.pincode = "Valid 6-digit pincode required"
    return newErrors
  }

  const handlePlaceOrder = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    placeOrder({ address: form.address, city: form.city, payment })
    setOrderPlaced(true)
    setTimeout(() => router.push("/orders"), 2000)
  }

  if (orderPlaced) {
    return (
      <div className={`min-h-screen flex justify-center items-center ${bg}`}>
        <div className={`${cardBg} rounded-2xl shadow-2xl p-12 text-center max-w-md w-full`}>
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="text-4xl font-bold text-green-600 mb-4">Order Placed!</h1>
          <p className="text-gray-500 text-lg mb-2">Thank you, <span className="font-bold">{form.name}</span>!</p>
          <p className="text-gray-500">Redirecting to Order History...</p>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className={`min-h-screen flex flex-col justify-center items-center ${bg}`}>
        <p className="text-2xl text-gray-500">Cart is empty!</p>
        <button onClick={() => router.push("/")} className="mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700">
          Go Shopping
        </button>
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-10 ${bg}`}>
      <h1 className="text-4xl font-bold text-center mb-10">Checkout</h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Left — Form */}
        <div className="flex flex-col gap-6">

          {/* Delivery Address */}
          <div className={`${cardBg} rounded-2xl shadow-lg p-6`}>
            <h2 className="text-2xl font-bold mb-6">📦 Delivery Address</h2>
            <div className="flex flex-col gap-4">
              <div>
                <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className={inputClass} />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} maxLength={10} className={inputClass} />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <textarea name="address" placeholder="Full Address" value={form.address} onChange={handleChange} rows={3} className={inputClass} />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input name="city" placeholder="City" value={form.city} onChange={handleChange} className={inputClass} />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} maxLength={6} className={inputClass} />
                  {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className={`${cardBg} rounded-2xl shadow-lg p-6`}>
            <h2 className="text-2xl font-bold mb-6">💳 Payment Method</h2>
            <div className="flex flex-col gap-4">
              {[
                { value: "cod", label: "💵 Cash on Delivery" },
                { value: "upi", label: "📱 UPI Payment" },
                { value: "card", label: "💳 Credit / Debit Card" },
              ].map((option) => (
                <label key={option.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer duration-300 ${payment === option.value ? "border-green-500 bg-green-50 text-black" : darkMode ? "border-gray-600" : "border-gray-200"}`}>
                  <input type="radio" name="payment" value={option.value} checked={payment === option.value} onChange={() => setPayment(option.value)} className="accent-green-600 w-5 h-5" />
                  <span className="text-lg font-semibold">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right — Order Summary */}
        <div>
          <div className={`${cardBg} rounded-2xl shadow-lg p-6 sticky top-24`}>
            <h2 className="text-2xl font-bold mb-6">🧾 Order Summary</h2>
            <div className="flex flex-col gap-4 max-h-72 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                  <div className="flex-1">
                    <p className="font-bold">{item.name}</p>
                    <p className="text-gray-500 text-sm">Qty: {item.qty}</p>
                  </div>
                  <p className="font-bold text-green-600">₹{item.price * item.qty}</p>
                </div>
              ))}
            </div>
            <div className={`border-t mt-6 pt-4 ${darkMode ? "border-gray-600" : "border-gray-200"}`}>
              <div className="flex justify-between text-lg"><span>Subtotal</span><span>₹{cartTotal}</span></div>
              <div className="flex justify-between text-lg mt-2"><span>Delivery</span><span className="text-green-600 font-bold">FREE</span></div>
              <div className="flex justify-between text-2xl font-bold mt-4"><span>Total</span><span className="text-green-600">₹{cartTotal}</span></div>
            </div>
            <button onClick={handlePlaceOrder} className="mt-6 bg-green-600 hover:bg-green-700 text-white w-full py-4 rounded-xl text-xl font-bold duration-300">
              Place Order 🎉
            </button>
            <button onClick={() => router.push("/cart")} className="mt-3 bg-gray-200 hover:bg-gray-300 text-black w-full py-3 rounded-xl font-bold duration-300">
              Back to Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}