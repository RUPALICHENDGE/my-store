export default function ProductCard({
  item,
  addToCart,
  openModal,
  wishlist,
  toggleWishlist,
}) {

  const isWishlisted = wishlist.some(
    (product) => product.id === item.id
  )

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl duration-300 relative">

      {/* Wishlist Button */}

      <button
        onClick={() => toggleWishlist(item)}
        className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full shadow flex justify-center items-center text-2xl z-10"
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      {/* Product Click */}

      <div
        onClick={() => openModal(item)}
        className="cursor-pointer"
      >

        <div className="overflow-hidden">

          <img
            src={item.image}
            alt={item.name}
            className="h-56 w-full object-cover hover:scale-110 duration-300"
          />

        </div>

        <div className="p-5">

          <p className="text-sm text-gray-500">
            {item.category}
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {item.name}
          </h2>

          <p className="text-green-600 text-2xl mt-3 font-bold">
            ₹{item.price}
          </p>

        </div>

      </div>

      {/* Add To Cart */}

      <div className="px-5 pb-5">

        <button
          onClick={() => addToCart(item)}
          className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-xl font-semibold"
        >
          Add To Cart
        </button>

      </div>

    </div>
  )
}