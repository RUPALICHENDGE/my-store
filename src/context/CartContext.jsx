"use client"

import { createContext, useContext, useState } from "react"

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [orders, setOrders] = useState([])
  const [toast, setToast] = useState(null)

  const showToast = (message, type = "success") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id)
      if (exists) {
        return prev.map((p) => p.id === item.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...prev, { ...item, qty: 1 }]
    })
    showToast(`${item.name} added to cart! 🛒`)
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id))
    showToast("Item removed from cart", "error")
  }

  const updateQty = (id, amount) => {
    setCart((prev) =>
      prev.map((p) => p.id === id ? { ...p, qty: Math.max(1, p.qty + amount) } : p)
    )
  }

  const toggleWishlist = (item) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === item.id)
      if (exists) {
        showToast(`${item.name} removed from wishlist`, "error")
        return prev.filter((p) => p.id !== item.id)
      } else {
        showToast(`${item.name} added to wishlist! ❤️`)
        return [...prev, item]
      }
    })
  }
  const addRecipe = (items, recipeName) => {
  setCart((prev) => {
    let next = [...prev]
    items.forEach((item) => {
      const exists = next.find((p) => p.id === item.id)
      if (exists) {
        next = next.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p))
      } else {
        next = [...next, { ...item, qty: 1 }]
      }
    })
    return next
  })
  showToast(`${recipeName} चे सगळे घटक cart मध्ये टाकले! 🛒`)
}

  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total: cartTotal,
      date: new Date().toLocaleDateString(),
      address: orderDetails.address,
      city: orderDetails.city,
      payment: orderDetails.payment,
      paymentStatus: orderDetails.paymentStatus,     
      transactionId: orderDetails.transactionId,     
      deliveryDate: orderDetails.deliveryDate,       
      deliverySlot: orderDetails.deliverySlot,       
      status: "Confirmed",
    }
    setOrders((prev) => [newOrder, ...prev])
    setCart([])
    showToast("Order placed successfully! 🎉")
  }

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0)
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0)
  

  return (
    <CartContext.Provider value={{
      cart, wishlist, search, setSearch, darkMode, setDarkMode,
      addToCart, removeFromCart, updateQty, toggleWishlist,
      cartCount, cartTotal, orders, placeOrder, toast, addRecipe
      
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}