"use client"

import { useState } from "react"

export default function ProductModal({ product, closeModal, addToCart }) {
  const [userRating, setUserRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [reviews, setReviews] = useState([])
  const [submitted, setSubmitted] = useState(false)

  if (!product) return null

  const handleSubmitReview = () => {
    if (userRating === 0 || !reviewText.trim()) return
    const newReview = {
      id: Date.now(),
      rating: userRating,
      text: reviewText,
      date: new Date().toLocaleDateString(),
    }
    setReviews((prev) => [newReview, ...prev])
    setReviewText("")
    setUserRating(0)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">

        {/* Image */}
        <img src={product.image} alt={product.name} className="w-full h-72 object-cover" />

        {/* Content */}
        <div className="p-6">

          <p className="text-sm text-gray-500">{product.category}</p>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.name}</h1>
          <p className="text-green-600 text-3xl font-bold mt-4">₹{product.price}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-4">
            <div className="text-yellow-500 text-xl font-bold">⭐ {product.rating}</div>
            <p className="text-gray-500">({product.reviews} Reviews)</p>
          </div>

          <p className="text-gray-600 mt-4">
            Fresh and high quality grocery item delivered directly to your home.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => addToCart(product)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl w-full font-bold duration-300"
            >
              Add To Cart
            </button>
            <button
              onClick={closeModal}
              className="bg-gray-200 hover:bg-gray-300 text-black px-6 py-3 rounded-xl w-full font-bold duration-300"
            >
              Close
            </button>
          </div>

          {/* Divider */}
          <div className="border-t my-6"></div>

          {/* Write Review */}
          <h2 className="text-2xl font-bold mb-4">✍️ Write a Review</h2>

          {/* Star Rating */}
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setUserRating(star)}
                className="text-3xl duration-200"
              >
                {star <= (hoverRating || userRating) ? "⭐" : "☆"}
              </button>
            ))}
          </div>

          {/* Review Text */}
          <textarea
            placeholder="Share your experience..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 px-4 py-3 rounded-xl outline-none resize-none"
          />

          <button
            onClick={handleSubmitReview}
            disabled={userRating === 0 || !reviewText.trim()}
            className="mt-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white w-full py-3 rounded-xl font-bold duration-300"
          >
            Submit Review
          </button>

          {submitted && (
            <p className="text-green-600 font-bold text-center mt-3">
              ✅ Review submitted! Thank you!
            </p>
          )}

          {/* Reviews List */}
          {reviews.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-bold mb-4">💬 User Reviews</h3>
              <div className="flex flex-col gap-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-yellow-500 font-bold">
                        {"⭐".repeat(review.rating)}
                      </div>
                      <p className="text-gray-400 text-sm">{review.date}</p>
                    </div>
                    <p className="text-gray-700">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}