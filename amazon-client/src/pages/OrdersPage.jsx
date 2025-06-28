import { useEffect, useState } from "react";
import axios from "../api/axios";
import styles from "./OrdersPage.module.scss";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("/order/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]));
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>My Orders</h2>

      {orders.length === 0 ? (
        <p className={styles.empty}>You have no orders yet.</p>
      ) : (
        <div className={styles.grid}>
          {orders.map((order, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.header}>
                <span className={styles.date}>
                  {new Date(order.orderDate).toLocaleString()}
                </span>
                <span className={styles.total}>
                  Total: ${order.totalPrice.toFixed(2)}
                </span>
              </div>

              <ul className={styles.items}>
                {order.items.map((item, i) => (
                  <li key={i} className={styles.item}>
                    <span className={styles.product}>{item.productName}</span>
                    <span className={styles.quantity}>
                      {item.quantity} × ${item.price.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
