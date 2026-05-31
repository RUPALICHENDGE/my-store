"use client"

import { useCart } from "@/context/CartContext"

export default function Toast() {
  const { toast } = useCart()

  if (!toast) return null

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl text-white font-bold text-lg duration-300 ${
      toast.type === "error" ? "bg-red-500" : "bg-green-600"
    }`}>
      {toast.message}
    </div>
  )
}