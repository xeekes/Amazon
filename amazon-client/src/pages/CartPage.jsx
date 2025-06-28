import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import styles from "./CartPage.module.scss";

function CartPage() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      axios
        .get("/cartitem/user", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setCart(res.data))
        .catch(() => setCart([]));
    } else {
      const localCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(localCart);
    }
  }, []);

  const getTotal = () => {
    return cart
      .reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
      .toFixed(2);
  };

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);

    const token = localStorage.getItem("token");
    if (!token) {
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      axios.delete(`/cartitem/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  };

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("You must be logged in to place an order.");
      return;
    }

    try {
      await axios.post("/order/checkout", null, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Order placed successfully! Redirecting...");
      setCart([]);
      localStorage.removeItem("cart");

      setTimeout(() => {
        navigate("/orders");
      }, 2000);
    } catch (error) {
      setMessage("Failed to place order. Please try again.");
    }
  };
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);

    const token = localStorage.getItem("token");
    const itemToUpdate = updatedCart.find((item) => item.id === id);

    if (!token) {
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      axios
        .put(
          "/cartitem",
          {
            id: itemToUpdate.id,
            productId: itemToUpdate.productId,
            quantity: newQuantity,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .catch(() => {
          setMessage("Failed to update quantity");
        });
    }
  };

  return (
    <div className={styles.cartContainer}>
      <h2>Your Cart</h2>

      {message && <div className={styles.messageBox}>{message}</div>}

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className={styles.cartList}>
            {cart.map((item, i) => (
              <li key={i} className={styles.cartItem}>
                <img src={item.imageUrl} alt={item.productName || item.name} />
                <div className={styles.details}>
                  <h4>{item.productName || item.name}</h4>
                  <p>${item.price}</p>
                  <div className={styles.quantityControl}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button onClick={() => handleRemove(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <strong>Total: ${getTotal()}</strong>
          </div>
          <div className={styles.actions}>
            <button onClick={handleCheckout}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
