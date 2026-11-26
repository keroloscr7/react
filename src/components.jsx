import { Link, NavLink, Navigate } from "react-router-dom";
import { useApp } from "./store.jsx";
import { StarIcon, HeartIcon } from "./icons.jsx";

export function Protected({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" />;
}

export function Loader({ loading, error, children }) {
  if (loading) return <p className="text-center py-20 text-brand">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-600">{error}</p>;
  return children;
}

export function Navbar() {
  const { token, logout, count } = useApp();

  const linkClass = ({ isActive }) =>
    "px-2 " + (isActive ? "text-brand font-extrabold" : "hover:text-brand");

  const publicLinks = [
    ["/", "Home"],
    ["/products", "Products"],
    ["/categories", "Categories"],
    ["/brands", "Brands"],
  ];

  return (
    <nav className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex flex-wrap gap-4 items-center p-4">
        <Link to="/" className="text-2xl font-extrabold text-brand mr-auto">
          FreshCart
        </Link>

        {publicLinks.map(([path, label]) => (
          <NavLink key={path} to={path} end className={linkClass}>
            {label}
          </NavLink>
        ))}

        {token ? (
          <>
            <NavLink to="/cart" className={linkClass}>Cart ({count})</NavLink>
            <NavLink to="/wishlist" className={linkClass}>Wishlist</NavLink>
            <NavLink to="/orders" className={linkClass}>Orders</NavLink>
            <NavLink to="/change-password" className={linkClass}>Password</NavLink>
            <button onClick={logout} className="text-red-600">Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>Login</NavLink>
            <NavLink to="/register" className={linkClass}>Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export function ProductCard({ p }) {
  const { addCart, toggleWish, wish } = useApp();
  const inWishlist = wish.includes(p.id);

  return (
    <div className="group bg-white rounded-xl border border-transparent hover:border-brand hover:shadow-lg transition p-3 flex flex-col">
      <Link to={"/products/" + p.id}>
        <img src={p.imageCover} alt={p.title} className="w-full h-52 object-contain" />
        <p className="text-xs text-brand mt-2">{p.category?.name}</p>
        <h3 className="font-semibold line-clamp-1">{p.title}</h3>
      </Link>

      <div className="flex justify-between text-sm my-1">
        <span>{p.price} EGP</span>
        <span className="flex items-center gap-1">
          <StarIcon className="w-4 h-4 text-yellow-400" />
          {p.ratingsAverage}
        </span>
      </div>

      <div className="flex gap-2 mt-auto items-center">
        <button
          onClick={() => addCart(p.id)}
          className="flex-1 bg-brand text-white rounded py-1.5 md:opacity-0 md:group-hover:opacity-100 transition"
        >
          Add to cart
        </button>
        <button
          onClick={() => toggleWish(p.id)}
          className={inWishlist ? "text-red-500" : "text-gray-300"}
          aria-label="Wishlist"
        >
          <HeartIcon />
        </button>
      </div>
    </div>
  );
}

export function Grid({ items, render }) {
  return <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{items.map(render)}</div>;
}

export function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-6xl mx-auto p-6 text-center">
        <h3 className="text-xl font-extrabold text-brand">FreshCart</h3>
        <p className="text-sm text-gray-500 mt-1">
          Fresh products delivered to your door. © 2026 FreshCart
        </p>
      </div>
    </footer>
  );
}