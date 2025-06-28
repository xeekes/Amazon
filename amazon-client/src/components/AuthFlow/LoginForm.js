import { useState } from "react";
import styles from "./AuthFlow.module.scss";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";
import axios from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import {
  storeAuthData,
  mergeCartWithServer,
  getAuthErrorMessage,
} from "../../utils/authUtils";

export default function LoginForm({ onRegister, onForgot, onSuccess }) {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/user/login", { email, password });
      const data = res.data;

      login({ token: data.token, name: data.name });
      storeAuthData(data);
      await mergeCartWithServer(data.token);

      onSuccess();
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h1>Welcome back</h1>
      <h3>Login into your account</h3>

      <div className={styles.form_fields}>
        <InputField
          label="Email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          id="password"
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className={styles.form_fields_additional}>
          <div>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Stay signed in</label>
          </div>
          <a onClick={onForgot}>Forgot password?</a>
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <Button type="submit">Login</Button>

      <p>
        Don't have an account? <a onClick={onRegister}>Create one</a>
      </p>
    </form>
  );
}
