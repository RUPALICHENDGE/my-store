"use client"

import Link from "next/link"
import { useCart } from "@/context/CartContext"

export default function Navbar({
  cartCount,
  search,
  setSearch,
  darkMode,
  setDarkMode,
}) {
  const { lang, changeLang, t } = useCart()

  return (
    <div className={`sticky top-0 z-50 shadow-lg ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-wrap md:flex-nowrap justify-between items-center gap-3 sm:gap-4">

        {/* Logo */}
        <Link href="/" className="order-1">
          <h1 className="text-xl sm:text-3xl font-bold text-green-500 cursor-pointer whitespace-nowrap">
            {t("store_name")}
          </h1>
        </Link>

        {/* Right Side */}
        <div className="order-2 md:order-3 flex items-center gap-2 sm:gap-3">

          {/* Language */}
          <button
            onClick={() => changeLang(lang === "en" ? "mr" : "en")}
            aria-label="Change language"
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 sm:px-4 rounded-xl font-bold whitespace-nowrap"
          >
            🌐 {lang === "en" ? "मराठी" : "English"}
          </button>

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className="bg-green-600 text-white px-3 py-2 sm:px-4 rounded-xl font-bold"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Login */}
          <Link href="/login" aria-label="Login">
            <div className="bg-gray-800 text-white px-3 py-2 sm:px-5 sm:py-3 rounded-xl font-bold cursor-pointer hover:bg-gray-700 duration-300 whitespace-nowrap">
              👤<span className="hidden sm:inline"> {t("login")}</span>
            </div>
          </Link>

          {/* Wishlist */}
          <Link href="/wishlist" aria-label="Wishlist">
            <div className="bg-red-500 text-white px-3 py-2 sm:px-5 sm:py-3 rounded-xl font-bold cursor-pointer hover:bg-red-600 duration-300 whitespace-nowrap">
              ❤️<span className="hidden sm:inline"> {t("wishlist")}</span>
            </div>
          </Link>

          {/* Cart */}
          <Link href="/cart" aria-label="Cart">
            <div className="bg-green-600 text-white px-3 py-2 sm:px-5 sm:py-3 rounded-xl font-bold cursor-pointer hover:bg-green-700 duration-300 whitespace-nowrap">
              🛒<span className="hidden sm:inline"> {t("cart")}:</span> {cartCount}
            </div>
          </Link>

        </div>

        {/* Search */}
        <input
          type="text"
          placeholder={t("search")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`order-3 md:order-2 border px-4 py-2 sm:px-5 sm:py-3 rounded-xl w-full md:w-96 outline-none text-base ${darkMode ? "bg-gray-900 text-white border-gray-700" : "bg-white text-black"}`}
        />

      </div>

    </div>
  )
}