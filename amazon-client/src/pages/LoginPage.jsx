import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import styles from "./AuthPage.module.scss";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/user/login", { email, password });

      const data = res.data;
      const token = data.token;

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.name);
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("userRole", data.role);

      const rawCart = JSON.parse(localStorage.getItem("cart")) || [];
      const localCart = rawCart.map((item) => ({
        productId: item.id,
        quantity: item.quantity || 1,
      }));

      await axios.post("/cartitem/merge", localCart, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      localStorage.removeItem("cart");

      navigate("/");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Login</h2>
        <form onSubmit={handleLogin} className={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Log In</button>
        </form>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
}
