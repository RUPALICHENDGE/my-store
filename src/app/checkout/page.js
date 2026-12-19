"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

/* ---------- Helpers ---------- */

const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()

const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4)
  return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d
}

const luhnCheck = (num) => {
  let sum = 0, alt = false
  for (let i = num.length - 1; i >= 0; i--) {
    let n = parseInt(num[i])
    if (alt) { n *= 2; if (n > 9) n -= 9 }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}

const validExpiry = (v) => {
  const m = v.match(/^(\d{2})\/(\d{2})$/)
  if (!m) return false
  const mm = +m[1], yy = +m[2]
  if (mm < 1 || mm > 12) return false
  return new Date(2000 + yy, mm, 0, 23, 59, 59) >= new Date()
}

const validUpi = (v) => /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(v)

// खऱ्या gateway ऐवजी नकली payment (नंतर Razorpay ने बदलता येईल)
const fakePayment = (method) =>
  new Promise((resolve) =>
    setTimeout(() => {
      if (method === "cod") return resolve({ success: true, transactionId: null })
      resolve({ success: true, transactionId: "TXN" + Date.now() })
      // fail दाखवायचं असेल तर: resolve({ success: false, message: "Payment failed. Please try again." })
    }, 2000)
  )

/* ---------- Delivery (same-day) ---------- */

const SLOTS = [
  { label: "9 AM - 12 PM", end: 12 },
  { label: "12 PM - 4 PM", end: 16 },
  { label: "4 PM - 8 PM", end: 20 },
]
const MIN_LEAD_HOURS = 1 // slot संपण्याच्या किती तास आधीपर्यंत order घेतली जाते

const getDeliveryInfo = () => {
  const now = new Date()
  const hourNow = now.getHours() + now.getMinutes() / 60
  const todaySlots = SLOTS.filter((s) => s.end - MIN_LEAD_HOURS > hourNow)

  if (todaySlots.length > 0) {
    return { date: now, slots: todaySlots, sameDay: true }
  }
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  return { date: tomorrow, slots: SLOTS, sameDay: false }
}

const formatDate = (d) =>
  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })

/* ---------- Page ---------- */

export default function CheckoutPage() {
  const { cart, cartTotal, darkMode, placeOrder } = useCart()
  const router = useRouter()

  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pincode: "" })
  const [payment, setPayment] = useState("cod")
  const [details, setDetails] = useState({ upi: "", cardNumber: "", expiry: "", cvv: "", cardName: "" })
  const [errors, setErrors] = useState({})
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState("")

  const [info] = useState(() => getDeliveryInfo())
  const [slot, setSlot] = useState(info.slots[0].label)
  const deliveryDate = formatDate(info.date)

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"
  const inputClass = `w-full border px-4 py-3 rounded-xl outline-none text-base ${darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"}`

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  const handleDetails = (e) => {
    let { name, value } = e.target
    if (name === "cardNumber") value = formatCard(value)
    if (name === "expiry") value = formatExpiry(value)
    if (name === "cvv") value = value.replace(/\D/g, "").slice(0, 3)
    setDetails({ ...details, [name]: value })
    setErrors({ ...errors, [name]: "" })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = "Name required"
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Valid 10-digit phone required"
    if (!form.address.trim()) newErrors.address = "Address required"
    if (!form.city.trim()) newErrors.city = "City required"
    if (!/^\d{6}$/.test(form.pincode)) newErrors.pincode = "Valid 6-digit pincode required"

    if (payment === "upi" && !validUpi(details.upi)) newErrors.upi = "Enter valid UPI ID (e.g. name@upi)"
    if (payment === "card") {
      const num = details.cardNumber.replace(/\s/g, "")
      if (num.length !== 16 || !luhnCheck(num)) newErrors.cardNumber = "Invalid card number"
      if (!details.cardName.trim()) newErrors.cardName = "Name on card required"
      if (!validExpiry(details.expiry)) newErrors.expiry = "Invalid or expired date"
      if (details.cvv.length !== 3) newErrors.cvv = "3-digit CVV required"
    }
    return newErrors
  }

  const handlePlaceOrder = async () => {
    if (processing) return
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setProcessing(true)
    setPaymentError("")

    const result = await fakePayment(payment)
    if (!result.success) {
      setPaymentError(result.message)
      setProcessing(false)
      return
    }

    placeOrder({
      address: form.address,
      city: form.city,
      payment,
      paymentStatus: payment === "cod" ? "Pending (pay on delivery)" : "Paid",
      transactionId: result.transactionId,
      deliveryDate,
      deliverySlot: slot,
    })
    setOrderPlaced(true)
    setTimeout(() => router.push("/orders"), 2000)
  }

  if (orderPlaced) {
    return (
      <div className={`min-h-screen flex justify-center items-center p-4 ${bg}`}>
        <div className={`${cardBg} rounded-2xl shadow-2xl p-6 sm:p-12 text-center max-w-md w-full`}>
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-green-600 mb-4">Order Placed!</h1>
          <p className="text-gray-500 text-lg mb-2">Thank you, <span className="font-bold">{form.name}</span>!</p>
          <p className="text-gray-500 mb-2">Delivery by <span className="font-bold">{deliveryDate}, {slot}</span></p>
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
    <div className={`min-h-screen p-4 sm:p-10 overflow-x-hidden ${bg}`}>
      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-6 sm:mb-10">Checkout</h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

        {/* Left — Form */}
        <div className="flex flex-col gap-6">

          {/* Delivery Address */}
          <div className={`${cardBg} rounded-2xl shadow-lg p-4 sm:p-6`}>
            <h2 className="text-xl sm:text-2xl font-bold mb-6">📦 Delivery Address</h2>
            <div className="flex flex-col gap-4">
              <div>
                <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className={inputClass} />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} maxLength={10} inputMode="numeric" className={inputClass} />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <textarea name="address" placeholder="Full Address" value={form.address} onChange={handleChange} rows={3} className={inputClass} />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input name="city" placeholder="City" value={form.city} onChange={handleChange} className={inputClass} />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} maxLength={6} inputMode="numeric" className={inputClass} />
                  {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Time */}
          <div className={`${cardBg} rounded-2xl shadow-lg p-4 sm:p-6`}>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">🚚 Delivery Time</h2>
            <p className="text-green-600 font-semibold mb-4">
              {info.sameDay ? "⚡ Same-day delivery: " : "Estimated delivery: "}{deliveryDate}
            </p>
            <div className="flex flex-col gap-3">
              {info.slots.map((s) => (
                <label key={s.label} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer duration-300 ${slot === s.label ? "border-green-500 bg-green-50 text-black" : darkMode ? "border-gray-600" : "border-gray-200"}`}>
                  <input type="radio" name="slot" checked={slot === s.label} onChange={() => setSlot(s.label)} className="accent-green-600 w-5 h-5" />
                  <span className="font-semibold">{s.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className={`${cardBg} rounded-2xl shadow-lg p-4 sm:p-6`}>
            <h2 className="text-xl sm:text-2xl font-bold mb-6">💳 Payment Method</h2>
            <div className="flex flex-col gap-4">
              {[
                { value: "cod", label: "💵 Cash on Delivery" },
                { value: "upi", label: "📱 UPI Payment" },
                { value: "card", label: "💳 Credit / Debit Card" },
              ].map((option) => (
                <label key={option.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer duration-300 ${payment === option.value ? "border-green-500 bg-green-50 text-black" : darkMode ? "border-gray-600" : "border-gray-200"}`}>
                  <input type="radio" name="payment" value={option.value} checked={payment === option.value} onChange={() => setPayment(option.value)} className="accent-green-600 w-5 h-5" />
                  <span className="text-base sm:text-lg font-semibold">{option.label}</span>
                </label>
              ))}
            </div>

            {/* UPI / Card fields: Payment card च्या आतच */}
            {payment === "upi" && (
              <div className="mt-4">
                <input name="upi" placeholder="UPI ID (e.g. rupali@upi)" value={details.upi} onChange={handleDetails} className={inputClass} />
                {errors.upi && <p className="text-red-500 text-sm mt-1">{errors.upi}</p>}
              </div>
            )}

            {payment === "card" && (
              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <input name="cardNumber" placeholder="1234 5678 9012 3456" value={details.cardNumber} onChange={handleDetails} inputMode="numeric" className={inputClass} />
                  {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                </div>
                <div>
                  <input name="cardName" placeholder="Name on Card" value={details.cardName} onChange={handleDetails} className={inputClass} />
                  {errors.cardName && <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input name="expiry" placeholder="MM/YY" value={details.expiry} onChange={handleDetails} inputMode="numeric" className={inputClass} />
                    {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                  </div>
                  <div>
                    <input name="cvv" type="password" placeholder="CVV" value={details.cvv} onChange={handleDetails} inputMode="numeric" className={inputClass} />
                    {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right — Order Summary */}
        <div>
          <div className={`${cardBg} rounded-2xl shadow-lg p-4 sm:p-6 lg:sticky lg:top-24`}>
            <h2 className="text-xl sm:text-2xl font-bold mb-6">🧾 Order Summary</h2>
            <div className="flex flex-col gap-4 max-h-72 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{item.name}</p>
                    <p className="text-gray-500 text-sm">Qty: {item.qty}</p>
                  </div>
                  <p className="font-bold text-green-600">₹{item.price * item.qty}</p>
                </div>
              ))}
            </div>
            <div className={`border-t mt-6 pt-4 ${darkMode ? "border-gray-600" : "border-gray-200"}`}>
              <div className="flex justify-between text-lg"><span>Subtotal</span><span>₹{cartTotal}</span></div>
              <div className="flex justify-between text-lg mt-2"><span>Delivery</span><span className="text-green-600 font-bold">FREE</span></div>
              <div className="flex justify-between gap-4 text-lg mt-2"><span>Delivery by</span><span className="font-bold text-right">{deliveryDate}, {slot}</span></div>
              <div className="flex justify-between text-2xl font-bold mt-4"><span>Total</span><span className="text-green-600">₹{cartTotal}</span></div>
            </div>

            {paymentError && <p className="text-red-500 text-center mt-4">{paymentError}</p>}

            <button
              onClick={handlePlaceOrder}
              disabled={processing}
              className="mt-6 bg-green-600 hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed text-white w-full py-4 rounded-xl text-xl font-bold duration-300"
            >
              {processing ? "Processing payment..." : `Pay ₹${cartTotal}`}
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