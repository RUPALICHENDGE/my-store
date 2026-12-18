"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import Navbar from "@/components/Navbar"
import ProductCard from "@/components/ProductCard"
import ProductModal from "@/components/ProductModal"
import Footer from "@/components/Footer"

const products = [
  // 🍎 Fruits
  { id: 1, name: "Apple", price: 120, category: "Fruits", rating: 4.5, reviews: 120, image: "https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 2, name: "Banana", price: 60, category: "Fruits", rating: 4.2, reviews: 98, image: "https://images.pexels.com/photos/1093038/pexels-photo-1093038.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 3, name: "Orange", price: 80, category: "Fruits", rating: 4.3, reviews: 85, image: "https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 4, name: "Mango", price: 150, category: "Fruits", rating: 4.8, reviews: 200, image: "https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 6, name: "Watermelon", price: 80, category: "Fruits", rating: 4.6, reviews: 150, image: "https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 7, name: "Strawberry", price: 180, category: "Fruits", rating: 4.7, reviews: 175, image: "https://images.pexels.com/photos/70746/strawberries-red-fruit-royalty-free-70746.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 8, name: "Pineapple", price: 110, category: "Fruits", rating: 4.3, reviews: 90, image: "https://images.pexels.com/photos/947879/pexels-photo-947879.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🥦 Vegetables
  { id: 13, name: "Tomato", price: 40, category: "Vegetables", rating: 4.0, reviews: 60, image: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 14, name: "Potato", price: 30, category: "Vegetables", rating: 4.1, reviews: 75, image: "https://images.pexels.com/photos/2286776/pexels-photo-2286776.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 15, name: "Onion", price: 35, category: "Vegetables", rating: 4.0, reviews: 55, image: "https://images.pexels.com/photos/4197444/pexels-photo-4197444.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 16, name: "Carrot", price: 45, category: "Vegetables", rating: 4.3, reviews: 70, image: "https://images.pexels.com/photos/1306559/pexels-photo-1306559.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 17, name: "Spinach", price: 30, category: "Vegetables", rating: 4.2, reviews: 50, image: "https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 21, name: "Cucumber", price: 25, category: "Vegetables", rating: 4.1, reviews: 55, image: "https://images.pexels.com/photos/37528/cucumber-salad-food-healthy-37528.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 22, name: "Peas", price: 55, category: "Vegetables", rating: 4.3, reviews: 65, image: "https://images.pexels.com/photos/255469/pexels-photo-255469.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🥛 Dairy
  { id: 26, name: "Milk", price: 50, category: "Dairy", rating: 4.6, reviews: 150, image: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 28, name: "Butter", price: 55, category: "Dairy", rating: 4.5, reviews: 110, image: "https://images.pexels.com/photos/531334/pexels-photo-531334.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 29, name: "Cheese", price: 120, category: "Dairy", rating: 4.7, reviews: 160, image: "https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 33, name: "Ice Cream", price: 150, category: "Dairy", rating: 4.9, reviews: 220, image: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🍞 Bakery
  { id: 34, name: "Bread", price: 45, category: "Bakery", rating: 4.4, reviews: 110, image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 35, name: "Brown Bread", price: 55, category: "Bakery", rating: 4.5, reviews: 130, image: "https://images.pexels.com/photos/1756062/pexels-photo-1756062.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 36, name: "Croissant", price: 80, category: "Bakery", rating: 4.6, reviews: 100, image: "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 38, name: "Cake", price: 350, category: "Bakery", rating: 4.8, reviews: 200, image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 39, name: "Cookies", price: 120, category: "Bakery", rating: 4.7, reviews: 175, image: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 41, name: "Pizza Base", price: 90, category: "Bakery", rating: 4.4, reviews: 115, image: "https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🥤 Beverages
  { id: 42, name: "Orange Juice", price: 80, category: "Beverages", rating: 4.5, reviews: 130, image: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 44, name: "Green Tea", price: 150, category: "Beverages", rating: 4.4, reviews: 120, image: "https://images.pexels.com/photos/792613/pexels-photo-792613.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 45, name: "Coffee", price: 200, category: "Beverages", rating: 4.7, reviews: 190, image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 46, name: "Strawberry Juice", price: 70, category: "Beverages", rating: 4.5, reviews: 135, image: "https://images.pexels.com/photos/3625372/pexels-photo-3625372.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 47, name: "Lemonade", price: 50, category: "Beverages", rating: 4.3, reviews: 100, image: "https://images.pexels.com/photos/2109099/pexels-photo-2109099.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🌾 Grains
  { id: 48, name: "Rice", price: 80, category: "Grains", rating: 4.5, reviews: 160, image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 50, name: "Oats", price: 120, category: "Grains", rating: 4.6, reviews: 150, image: "https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 51, name: "Dosa", price: 90, category: "Grains", rating: 4.3, reviews: 110, image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400" },
]

const categories = ["All", "Fruits", "Vegetables", "Dairy", "Bakery", "Beverages", "Grains"]

const perks = [
  { icon: "🚚", title: "Fast Delivery", text: "Next-day delivery" },
  { icon: "🌱", title: "Fresh Quality", text: "Handpicked daily" },
  { icon: "🔒", title: "Secure Payment", text: "UPI, Card & COD" },
]

export default function Home() {
  const { addToCart, toggleWishlist, wishlist, search, setSearch, darkMode, setDarkMode, cartCount } = useCart()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === "All" || p.category === activeCategory
    return matchSearch && matchCategory
  })

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const perkBg = darkMode ? "bg-gray-800" : "bg-white"

  return (
    <div className={`min-h-screen overflow-x-hidden ${bg}`}>

      <Navbar
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-4 sm:mt-6">
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-3xl p-6 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="text-center sm:text-left">
            <p className="font-semibold opacity-90">🌿 100% Fresh & Organic</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold mt-2 leading-tight">
              Fresh groceries,<br />delivered to your door
            </h2>
            <p className="mt-3 opacity-90">Fruits, vegetables, dairy and more</p>
            <a
              href="#products"
              className="inline-block mt-6 bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:scale-105 duration-300"
            >
              Shop Now
            </a>
          </div>
          <div className="text-6xl sm:text-8xl">🥦🍎🥕</div>
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-4 sm:mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
          {perks.map((p) => (
            <div key={p.title} className={`${perkBg} rounded-2xl shadow p-4 flex items-center gap-4`}>
              <span className="text-3xl">{p.icon}</span>
              <div>
                <p className="font-bold">{p.title}</p>
                <p className="text-gray-500 text-sm">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <div id="products" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 scroll-mt-32">
        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-6 sm:mb-8">Our Products</h2>

        {/* Category Filter: मोबाईलवर आडवं स्क्रोल, मोठ्या screen वर wrap */}
        <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible [scrollbar-width:none]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 sm:px-6 rounded-full font-semibold text-base sm:text-lg duration-300 ${
                activeCategory === cat
                  ? "bg-green-600 text-white shadow-lg"
                  : darkMode
                  ? "bg-gray-700 text-white hover:bg-green-600"
                  : "bg-white text-black hover:bg-green-600 hover:text-white shadow"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 text-xl mt-20">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                addToCart={addToCart}
                openModal={setSelectedProduct}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        closeModal={() => setSelectedProduct(null)}
        addToCart={addToCart}
      />

      <Footer />
    </div>
  )
}