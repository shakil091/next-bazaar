# NextBazaar

NextBazaar is a modern, full-stack e-commerce web application built with Next.js 15, MongoDB, and Tailwind CSS.  
It is production-ready, fully responsive, and features both user and admin dashboards.

---

## ✨ Features

- **Landing Page:**  
  Hero section, Product Highlights, Navbar, Footer
- **Authentication:**  
  Email/password & Google OAuth (NextAuth.js)
- **Products:**  
  Browse all products, product details, search
- **Dashboard:**  
  - Responsive sidebar (slide-in animation on mobile)
  - Product & User management (CRUD)
  - Protected routes (only authenticated users)
- **Add Product:**  
  Add new products from the admin panel
- **About Page:**  
  Information about the company/site
- **API:**  
  RESTful API endpoints (products, register, auth)
- **MongoDB:**  
  Cloud database integration
- **Responsive Design:**  
  Mobile-first UI with Tailwind CSS

---

## 🚀 Demo

Live: [https://next-bazaar-0.vercel.app/](https://next-bazaar-0.vercel.app/)

---

## 🛠️ Technology Stack

- [Next.js 15 (App Router)](https://nextjs.org/)
- [MongoDB Atlas](https://www.mongodb.com/)
- [NextAuth.js](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Vercel](https://vercel.com/) (Deployment)

---

## ⚡️ Getting Started

### Local Development

1. **Clone the repository:**
    ```bash
    git clone https://github.com/shakilsarkar12/next-bazaar.git
    cd next-bazaar
    ```

2. **Install dependencies:**
    ```bash
    npm install
    ```

3. **Configure `.env.local`:**
    ```
    NEXTAUTH_SECRET=your_secret
    NEXTAUTH_URL=http://localhost:3000
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret
    MONGODB_URI=your_mongodb_uri
    NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
    DB_NAME=nextBazaarDB
    ```

4. **Run the development server:**
    ```bash
    npm run dev
    ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Folder Structure

```
src/
  app/                # Next.js app routes (pages, API, dashboard)
  components/         # Reusable React components
  lib/                # Database connection, utilities
  next-auth/          # NextAuth custom config
```

---

## 🖥️ Dashboard Responsiveness

- On mobile, the Navbar shows a menu icon; clicking it slides the Sidebar in/out smoothly.
- On desktop, the Sidebar is always visible.
- Dashboard route: `/dashboard`

---

## 📝 Contribution

Pull requests and issues are welcome!

---

## 📄 License

MIT

---

**Developer:**  
Md Shakil Sarkar
[GitHub](https://github.com/shakilsarkar12)  