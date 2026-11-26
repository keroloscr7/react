import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import { api } from "./api";

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

function getUserId(token) {
  if (!token) return null;
  try {
    return jwtDecode(token).id;
  } catch {
    return null;
  }
}

export function Provider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [wish, setWish] = useState([]);
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const userId = getUserId(token);

  const toast = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  };

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const refresh = useCallback(async () => {
    if (!localStorage.getItem("token")) {
      setWish([]);
      setCount(0);
      return;
    }
    try {
      const [wishlistResponse, cartResponse] = await Promise.all([
        api.get("/wishlist"),
        api.get("/cart"),
      ]);
      setWish(wishlistResponse.data.data.map((product) => product.id || product._id));
      setCount(cartResponse.data.numOfCartItems);
    } catch {
      setCount(0);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [token, refresh]);

  const addCart = async (productId) => {
    try {
      const response = await api.post("/cart", { productId });
      setCount(response.data.numOfCartItems);
      toast("Added to cart");
    } catch {
      toast("Login first");
    }
  };

  const toggleWish = async (productId) => {
    try {
      if (wish.includes(productId)) {
        await api.delete("/wishlist/" + productId);
      } else {
        await api.post("/wishlist", { productId });
      }
      await refresh();
    } catch {
      toast("Login first");
    }
  };

  const value = { token, userId, login, logout, wish, count, refresh, addCart, toggleWish, toast };

  return (
    <AppContext.Provider value={value}>
      {children}
      {message && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-brand text-white px-5 py-2 rounded-lg shadow z-50">
          {message}
        </div>
      )}
    </AppContext.Provider>
  );
}