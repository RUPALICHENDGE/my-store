"use client"

import Link from "next/link"

export default function Navbar({
  cartCount,
  search,
  setSearch,
  darkMode,
  setDarkMode,
}) {

  return (
    <div className={`sticky top-0 z-50 shadow-lg ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}>

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-3xl font-bold text-green-500 cursor-pointer">
            Rupali's Store
          </h1>
        </Link>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`border px-5 py-3 rounded-xl w-full md:w-96 outline-none ${darkMode ? "bg-gray-900 text-white border-gray-700" : "bg-white text-black"}`}
        />

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-green-600 text-white px-4 py-2 rounded-xl font-bold"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Login */}
          <Link href="/login">
            <div className="bg-gray-800 text-white px-5 py-3 rounded-xl font-bold cursor-pointer hover:bg-gray-700 duration-300">
              👤 Login
            </div>
          </Link>

          {/* Wishlist */}
          <Link href="/wishlist">
            <div className="bg-red-500 text-white px-5 py-3 rounded-xl font-bold cursor-pointer hover:bg-red-600 duration-300">
              ❤️ Wishlist
            </div>
          </Link>

          {/* Cart */}
          <Link href="/cart">
            <div className="bg-green-600 text-white px-5 py-3 rounded-xl font-bold cursor-pointer hover:bg-green-700 duration-300">
              🛒 Cart: {cartCount}
            </div>
          </Link>

        </div>

      </div>

    </div>
  )
}