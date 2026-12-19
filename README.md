# 🛒 Rupali's Store

A modern, mobile-friendly grocery shopping website built with **Next.js** and **Tailwind CSS**. Browse fresh groceries, add them to the cart, pick a delivery slot and place an order, in English or Marathi.

🔗 **Live Demo:** https://my-store-two-lemon.vercel.app

> This is a front-end portfolio project. Payments are simulated and no real money is charged.

---

## 📸 Screenshots

| Home | Checkout |
|---|---|
| ![Home](docs/home.png) | ![Checkout](docs/checkout.png) |

| Mobile | Dark Mode |
|---|---|
| ![Mobile](docs/mobile.png) | ![Dark mode](docs/dark.png) |

*(Add your screenshots to a `docs` folder in the repository.)*

---

## ✨ Features

### Shopping
- Product catalogue with categories (Fruits, Vegetables, Dairy, Bakery, Snacks, Dry Fruits)
- Live search by product name (works in English and Marathi)
- Product details popup with ratings and reviews
- Cart with quantity controls and automatic totals
- Wishlist
- Floating cart button that stays visible while scrolling

### Smart grocery features
- **Recipe shopping:** one click adds every ingredient of a dish (e.g. Fruit Salad, Veg Sandwich) to the cart
- **Monthly grocery list:** save your cart as a list and reorder it with one click
- **Reorder:** repeat any previous order from the order history
- **Order history** that is saved in the browser and survives a page refresh

### Checkout
- Delivery address form with validation (10-digit phone, 6-digit pincode, required fields)
- **Same-day delivery logic:** shows only the time slots that are still available today, otherwise the next day
- Payment options: Cash on Delivery, UPI and Card
- Card form with auto-formatting, Luhn card-number check, expiry and CVV validation
- UPI ID validation
- Loading state that prevents double orders
- Order confirmation with the delivery date and time slot

### Experience
- 🌐 **English / मराठी language switch** (remembered between visits)
- 🌙 Dark mode
- 📱 Fully responsive: designed mobile-first, works from phones to desktops
- Toast notifications for cart and list actions

---

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| Framework | Next.js (App Router) |
| UI | React, Tailwind CSS |
| State management | React Context API |
| Storage | Browser `localStorage` (orders, monthly list, language) |
| Deployment | Vercel |

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/RUPALICHENDGE/my-store.git

# 2. Go into the project folder
cd my-store

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.js            # Home page (hero, recipes, products)
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout with validation and delivery slots
│   ├── orders/            # Order history and reorder
│   ├── wishlist/          # Wishlist page
│   └── login/             # Login page
├── components/            # Navbar, ProductCard, ProductModal, Footer, MonthlyList
├── context/               # CartContext (cart, orders, language, lists)
└── lib/
    └── translations.js    # English and Marathi text
```

---

## 🗺️ Roadmap

- [ ] Complete Marathi translation on every page
- [ ] Pincode-based delivery check
- [ ] Delivery tracking progress bar
- [ ] Real payment gateway (Razorpay) with a secure server-side order flow
- [ ] Backend and database for accounts, stock and orders
- [ ] Admin panel for the shopkeeper
- [ ] Order bills sent on WhatsApp

---

## ⚠️ Notes

- Payment is a **demo**: no card or UPI details are sent or stored anywhere.
- Orders and the monthly list are stored only in the visitor's own browser.
- Product images are loaded from [Pexels](https://www.pexels.com).

---

## 👩‍💻 Author

**Rupali Chendge**
GitHub: [@RUPALICHENDGE](https://github.com/RUPALICHENDGE)

Available for freelance front-end work. Feel free to get in touch.