"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const { darkMode } = useCart()
  const router = useRouter()

  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const cardBg = darkMode ? "bg-gray-800" : "bg-white"
  const inputClass = `w-full border px-4 py-3 rounded-xl outline-none ${darkMode ? "bg-gray-700 text-white border-gray-600" : "bg-white text-black border-gray-300"}`

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  const validate = () => {
    const newErrors = {}
    if (!isLogin && !form.name.trim()) newErrors.name = "Name required"
    if (!form.email.trim() || !form.email.includes("@")) newErrors.email = "Valid email required"
    if (!form.password.trim() || form.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    return newErrors
  }

  const handleSubmit = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSuccess(true)
    setTimeout(() => {
      router.push("/")
    }, 2000)
  }

  if (success) {
    return (
      <div className={`min-h-screen flex justify-center items-center ${bg}`}>
        <div className={`${cardBg} rounded-2xl shadow-2xl p-12 text-center max-w-md w-full`}>
          <div className="text-7xl mb-6">{isLogin ? "👋" : "🎉"}</div>
          <h1 className="text-3xl font-bold text-green-600 mb-4">
            {isLogin ? "Welcome Back!" : "Account Created!"}
          </h1>
          <p className="text-gray-500 text-lg">Redirecting to home...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen flex justify-center items-center p-6 ${bg}`}>
      <div className={`${cardBg} rounded-2xl shadow-2xl p-10 w-full max-w-md`}>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-2">
          {isLogin ? "Login" : "Sign Up"}
        </h1>
        <p className="text-center text-gray-500 mb-8">
          {isLogin ? "Welcome back! 👋" : "Create your account 🎉"}
        </p>

        {/* Toggle */}
        <div className={`flex rounded-xl overflow-hidden mb-8 ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
          <button
            onClick={() => { setIsLogin(true); setErrors({}) }}
            className={`w-1/2 py-3 font-bold duration-300 ${isLogin ? "bg-green-600 text-white" : "text-gray-500"}`}
          >
            Login
          </button>
          <button
            onClick={() => { setIsLogin(false); setErrors({}) }}
            className={`w-1/2 py-3 font-bold duration-300 ${!isLogin ? "bg-green-600 text-white" : "text-gray-500"}`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">

          {/* Name - only signup */}
          {!isLogin && (
            <div>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
          )}

          {/* Email */}
          <div>
            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white w-full py-4 rounded-xl text-xl font-bold duration-300"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

          {/* Switch */}
          <p className="text-center text-gray-500 mt-2">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => { setIsLogin(!isLogin); setErrors({}) }}
              className="text-green-600 font-bold hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>

        </div>

      </div>
    </div>
  )
}