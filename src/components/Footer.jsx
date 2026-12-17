export default function Footer() {
  return (
    <div className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-10 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}

        <div>

          <h1 className="text-3xl font-bold text-green-400">
            Rupali's Store
          </h1>

          <p className="mt-4 text-gray-400">
            Fresh fruits, vegetables and daily
            essentials delivered to your home.
          </p>

        </div>

        {/* Links */}

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Quick Links
          </h2>

          <div className="flex flex-col gap-3 text-gray-400">

            <button className="hover:text-white text-left">
              Home
            </button>

            <button className="hover:text-white text-left">
              Products
            </button>

            <button className="hover:text-white text-left">
              Categories
            </button>

            <button className="hover:text-white text-left">
              Cart
            </button>

          </div>

        </div>

        {/* Contact */}

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Contact
          </h2>

          <div className="text-gray-400 space-y-3">

            <p>Mumbai, Maharashtra</p>

            <p>+91 7208170769</p>

            <p>Rupalisstore@gmail.com</p>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 py-4 text-center text-gray-500">

        © 2026 Rupali's Store. All Rights Reserved.

      </div>

    </div>
  )
}