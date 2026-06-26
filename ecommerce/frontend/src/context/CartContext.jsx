import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) {
      setCart([]);
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.get("/cart");
      setCart(data);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      toast.error("Please login to add items to your cart");
      return false;
    }

    try {
      const { data } = await api.post("/cart", { product_id: productId, quantity });
      setCart(data);
      toast.success("Added to cart");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add to cart");
      return false;
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      const { data } = await api.put(`/cart/${cartId}`, { quantity });
      setCart(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update cart");
    }
  };

  const removeFromCart = async (cartId) => {
    try {
      const { data } = await api.delete(`/cart/${cartId}`);
      setCart(data);
      toast.success("Removed from cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not remove item");
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const value = useMemo(
    () => ({ cart, loading, total, count, fetchCart, addToCart, updateQuantity, removeFromCart, setCart }),
    [cart, loading, total, count]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
