import { CartProvider } from "@/context/CartContext"
import Toast from "@/components/Toast"
import "./globals.css"

export const metadata = {
  title: "Rupali's Store",
  description: "Fresh groceries delivered to your home",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
          <Toast />
        </CartProvider>
      </body>
    </html>
  )
}