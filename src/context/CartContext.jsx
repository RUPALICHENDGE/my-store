"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { translations, productNamesMr } from "@/lib/translations"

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
  const [lang, setLang] = useState("en")

  // आधी सेव्ह केलेली भाषा, cart, wishlist, dark mode, orders आणि यादी परत आणा
  useEffect(() => {
    const read = (key, setter) => {
      try {
        const v = localStorage.getItem(key)
        if (v) setter(JSON.parse(v))
      } catch (e) {}
    }

    try {
      const l = localStorage.getItem("lang")
      if (l === "mr" || l === "en") setLang(l)
    } catch (e) {}

    read("cart", setCart)
    read("wishlist", setWishlist)
    read("darkMode", setDarkMode)
    read("orders", setOrders)
    read("monthlyList", setSavedList)

    setLoaded(true)
  }, [])

  // बदल झाला की सेव्ह करा (पहिल्यांदा लोड होण्याआधी नाही, नाहीतर जुना डेटा पुसला जातो)
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem("cart", JSON.stringify(cart)) } catch (e) {}
  }, [cart, loaded])

  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem("wishlist", JSON.stringify(wishlist)) } catch (e) {}
  }, [wishlist, loaded])

  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem("darkMode", JSON.stringify(darkMode)) } catch (e) {}
  }, [darkMode, loaded])

  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem("orders", JSON.stringify(orders)) } catch (e) {}
  }, [orders, loaded])

  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem("monthlyList", JSON.stringify(savedList)) } catch (e) {}
  }, [savedList, loaded])

  const changeLang = (l) => {
    setLang(l)
    try { localStorage.setItem("lang", l) } catch (e) {}
  }

  // t("login") = निवडलेल्या भाषेतला मजकूर
  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key
  // pn("Apple") = वस्तूचं नाव (मराठीत निवडलं असेल तर सफरचंद)
  const pn = (name) => (lang === "mr" ? productNamesMr[name] || name : name)

  const showToast = (message, type = "success") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id)
      if (exists) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p))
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
      prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + amount) } : p))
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

  // एकाच वेळी अनेक वस्तू cart मध्ये टाकणं (qty सहित)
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

  const addRecipe = (items, recipeName) => {
    const withQty = items.map((i) => ({ ...i, qty: 1 }))
    addItemsToCart(withQty, t("toast_recipe").replace("{name}", recipeName))
  }

  const reorder = (order) => addItemsToCart(order.items, t("toast_reorder"))

  const saveMonthlyList = () => {
    if (cart.length === 0) {
      showToast(t("toast_cart_empty"), "error")
      return
    }
    setSavedList(cart.map((i) => ({ ...i })))
    showToast(t("toast_list_saved"))
  }

  const addListToCart = () => addItemsToCart(savedList, t("toast_list_added"))

  const clearMonthlyList = () => {
    setSavedList([])
    showToast(t("toast_list_cleared"), "error")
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
    return newOrder
  }

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0)
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart, wishlist, search, setSearch, darkMode, setDarkMode,
        addToCart, removeFromCart, updateQty, toggleWishlist,
        cartCount, cartTotal, orders, placeOrder, toast,
        addRecipe, reorder, savedList, saveMonthlyList, addListToCart, clearMonthlyList,
        lang, changeLang, t, pn,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}