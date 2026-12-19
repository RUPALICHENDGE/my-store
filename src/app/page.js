"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import Navbar from "@/components/Navbar"
import ProductCard from "@/components/ProductCard"
import ProductModal from "@/components/ProductModal"
import Footer from "@/components/Footer"
import MonthlyList from "@/components/MonthlyList"
import Link from "next/link"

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
 
     // 🍪 Snacks
  { id: 60, name: "Potato Chips", price: 20, category: "Snacks", rating: 4.2, reviews: 80, image: "https://images.pexels.com/photos/568805/pexels-photo-568805.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 61, name: "Namkeen", price: 60, category: "Snacks", rating: 4.4, reviews: 95, image: "https://images.pexels.com/photos/4553111/pexels-photo-4553111.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 62, name: "Chocolate", price: 100, category: "Snacks", rating: 4.7, reviews: 140, image: "https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 63, name: "Biscuits", price: 30, category: "Snacks", rating: 4.3, reviews: 110, image: "https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&cs=tinysrgb&w=400" },

  // 🌰 Dry Fruits
  { id: 70, name: "Almonds", price: 600, category: "Dry Fruits", rating: 4.6, reviews: 90, image: "https://images.pexels.com/photos/1013420/pexels-photo-1013420.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 71, name: "Cashew", price: 700, category: "Dry Fruits", rating: 4.7, reviews: 85, image: "https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 72, name: "Raisins", price: 250, category: "Dry Fruits", rating: 4.4, reviews: 70, image: "https://images.pexels.com/photos/4033324/pexels-photo-4033324.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 73, name: "Dates", price: 300, category: "Dry Fruits", rating: 4.5, reviews: 75, image: "https://images.pexels.com/photos/5945755/pexels-photo-5945755.jpeg?auto=compress&cs=tinysrgb&w=400" },
]
const categories = ["All", "Fruits", "Vegetables", "Dairy", "Bakery", "Snacks", "Dry Fruits"]

const perks = [
  { icon: "🚚", title: "fast_delivery", text: "next_day" },
  { icon: "🌱", title: "fresh_quality", text: "handpicked" },
  { icon: "🔒", title: "secure_payment", text: "pay_modes" },
]
const recipes = [
  { id: "fruit-salad", key: "recipe_fruit_salad", emoji: "🥗", items: ["Apple", "Banana", "Orange", "Strawberry", "Pineapple"] },
  { id: "sandwich", key: "recipe_sandwich", emoji: "🥪", items: ["Brown Bread", "Butter", "Tomato", "Cucumber", "Onion", "Cheese"] },
  { id: "pizza", key: "recipe_pizza", emoji: "🍕", items: ["Pizza Base", "Cheese", "Tomato", "Onion"] },
  { id: "mango-shake", key: "recipe_mango_shake", emoji: "🥭", items: ["Mango", "Milk"] },
  { id: "aloo", key: "recipe_aloo", emoji: "🥔", items: ["Potato", "Tomato", "Onion"] },
]

export default function Home() {
  const { addToCart, addRecipe, toggleWishlist, wishlist, search, setSearch, darkMode, setDarkMode, cartCount, t, pn } = useCart()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
    pn(p.name).includes(search)
    const matchCategory = activeCategory === "All" || p.category === activeCategory
    return matchSearch && matchCategory
  })

  const bg = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  const perkBg = darkMode ? "bg-gray-800" : "bg-white"
  const recipeItems = (r) => r.items.map((n) => products.find((p) => p.name === n)).filter(Boolean)
  const recipeTotal = (r) => recipeItems(r).reduce((sum, p) => sum + p.price, 0)

  return (
    <div className={`min-h-screen overflow-x-clip ${bg}`}>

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
          <p className="font-bold">{t(p.title)}</p>
          <p className="text-gray-500 text-sm">{t(p.text)}</p>
        </div>
      </div>
    ))}
  </div>
</section>

    {/* Recipes */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
  <h2 className="text-xl sm:text-3xl font-bold mb-1">👩‍🍳 {t("recipes_title")}</h2>
  <p className="text-gray-500 mb-4">{t("recipes_sub")}</p>

  <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-3 [scrollbar-width:none]">
    {recipes.map((r) => (
      <div key={r.id} className={`${perkBg} shrink-0 w-56 sm:w-64 rounded-2xl shadow p-4 flex flex-col`}>
        <div className="text-4xl">{r.emoji}</div>
        <h3 className="font-bold text-lg mt-2">{t(r.key)}</h3>
        <p className="text-gray-500 text-sm mt-1 flex-1">{r.items.map(pn).join(", ")}</p>
        <p className="font-bold text-green-600 mt-3">₹{recipeTotal(r)}</p>
        <button
          onClick={() => addRecipe(recipeItems(r), t(r.key))}
          className="mt-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-bold duration-300"
        >
          🛒 {t("add_all")}
        </button>
      </div>
    ))}
  </div>
</section>
   <MonthlyList />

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
      {/* Floating Cart Button */}
     <Link
       href="/cart"
       aria-label="Open cart"
       className="fixed bottom-5 right-5 z-50 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl px-5 py-4 font-bold flex items-center gap-2 duration-300 hover:scale-105"
       >
       🛒 <span>{cartCount}</span>
      </Link>

      <Footer />
    </div>
  )
}