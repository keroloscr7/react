import { Routes, Route } from "react-router-dom";
import { Navbar, Protected, Footer } from "./components.jsx";
import Home from "./pages/Home.jsx";
import { Products, ProductDetails, List, Detail } from "./pages/Catalog.jsx";
import { Login, Register, Forgot, ChangePassword } from "./pages/Auth.jsx";
import { Cart, Wishlist, Checkout, Orders } from "./pages/Shop.jsx";

export default function App() {
  const protect = (page) => <Protected>{page}</Protected>;

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/brands" element={<List kind="brands" />} />
          <Route path="/brands/:id" element={<Detail kind="brands" />} />
          <Route path="/categories" element={<List kind="categories" />} />
          <Route path="/categories/:id" element={<Detail kind="categories" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<Forgot />} />
          <Route path="/change-password" element={protect(<ChangePassword />)} />
          <Route path="/cart" element={protect(<Cart />)} />
          <Route path="/wishlist" element={protect(<Wishlist />)} />
          <Route path="/checkout/:cartId" element={protect(<Checkout />)} />
          <Route path="/orders" element={protect(<Orders />)} />
          <Route path="*" element={<p className="text-center py-20">Page not found</p>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}