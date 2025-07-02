// components/CartModal/CartModal.jsx
import styles from "./CartModal.module.scss";
import { useEffect, useState } from "react";
import Cart from "../../iconComponents/CartEmpty";
import Trashcan from "../../iconComponents/Trashcan";
import Plus from "../../iconComponents/Plus";
import Minus from "../../iconComponents/Minus";
import axios from "../../api/axios";
import Catalog from "../Catalog/Catalog";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import PriceDisplay from "../PriceDisplay/PriceDisplay";
import { Close } from "../../iconComponents";
export default function CartModal({ onClose }) {
  const [cart, setCart] = useState([]);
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
    return cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0).toFixed(2);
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
      axios.put(
        "/cartitem",
        {
          id: itemToUpdate.id,
          productId: itemToUpdate.productId,
          quantity: newQuantity,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    }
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

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.top_row}>
            <div>
                <Cart style={{color: "#0e2042"}}></Cart>
                <h2>Shopping Cart</h2>
            </div>

            <button className={styles.closeBtn} onClick={onClose}><Plus style={{color: "#0E2042"}}></Plus></button>
        </div>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul className={styles.cartList}>
              {cart.map((item, i) => (
                
                <li key={i} className={styles.cartItem}>
                    
                  <img src={item.imageUrl} alt={item.productName || item.name} />
                  <div className={styles.details}>
                    <div className={styles.top}>
                        <h4>{item.productName || item.name}</h4>
                        <button onClick={() => handleRemove(item.id)}><Trashcan style={{color: "#0E2042"}}></Trashcan></button>
                    </div>
                    <div className={styles.bottom}>
                        <div className={styles.quantityControl}>
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus style={{color: "#0E2042"}}></Minus></button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus style={{color: "#0E2042"}}></Plus></button>
                        </div>
                        <div className={styles.price}>
                           
                            <PriceDisplay fontSize1={1.5} fontSize2={.75} color={"#0e2042"} price={item.price * item.quantity} />
                            <div className={styles.compound_price}>
                                {item.quantity} x
                                <PriceDisplay fontSize1={.875}  fontSize2={.5} color={"#818DA0"}    price={item.price} />
                            </div>

                        </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.total}>
                <Button onClick={onClose} variant="secondary">Continue Shopping</Button>
                <div className={styles.checkout}>
                    <h2>Total: </h2>
                    <PriceDisplay price={Number(getTotal())} color="#0e2042"  fontSize1={2}  fontSize2={1}/>
                    <Button onClick={() => {
                        onClose();
                        navigate("/checkout");
                      }}>Checkout
                    </Button>

                </div>
            </div>
          </>
        )}

        <div>
            <h2>
                You might also like
            </h2>
            <Catalog batchSize={15} showMoreButton={true} grid={5}/>
        </div>
      </div>
    </div>
  );
}
