"use client"

import { createContext, useContext, useState, useEffect } from "react"

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [orders, setOrders] = useState([])
  const [toast, setToast] = useState(null)
  const [savedList, setSavedList] = useState([])
const [loaded, setLoaded] = useState(false)

// आधी सेव्ह केलेले orders आणि यादी परत आणा
useEffect(() => {
  try {
    const o = localStorage.getItem("orders")
    if (o) setOrders(JSON.parse(o))
    const l = localStorage.getItem("monthlyList")
    if (l) setSavedList(JSON.parse(l))
  } catch (e) {}
  setLoaded(true)
}, [])

useEffect(() => {
  if (!loaded) return
  try { localStorage.setItem("orders", JSON.stringify(orders)) } catch (e) {}
}, [orders, loaded])

useEffect(() => {
  if (!loaded) return
  try { localStorage.setItem("monthlyList", JSON.stringify(savedList)) } catch (e) {}
}, [savedList, loaded])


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
const addItemsToCart = (items, message) => {
  setCart((prev) => {
    let next = [...prev]
    items.forEach((item) => {
      const exists = next.find((p) => p.id === item.id)
      if (exists) {
        next = next.map((p) => (p.id === item.id ? { ...p, qty: p.qty + item.qty } : p))
      } else {
        next = [...next, { ...item }]
      }
    })
    return next
  })
  showToast(message)
}

const reorder = (order) => addItemsToCart(order.items, "जुना order पुन्हा cart मध्ये टाकला! 🛒")

const saveMonthlyList = () => {
  if (cart.length === 0) {
    showToast("Cart रिकामं आहे, आधी वस्तू टाका", "error")
    return
  }
  setSavedList(cart.map((i) => ({ ...i })))
  showToast("मासिक यादी सेव्ह केली! 📝")
}

const addListToCart = () => addItemsToCart(savedList, "मासिक यादी cart मध्ये टाकली! 🛒")

const clearMonthlyList = () => {
  setSavedList([])
  showToast("यादी काढली", "error")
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
      cartCount, cartTotal, orders, placeOrder, toast, addRecipe, reorder, savedList, saveMonthlyList, addListToCart, clearMonthlyList
      
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}