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

export default function RegisterForm({ onBack, onNext }) {
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Регистрируем пользователя
      await axios.post("/user/register", {
        name,
        surname,
        email,
        password,
      });

      // Сразу логиним
      const res = await axios.post("/user/login", {
        email,
        password,
      });
      const data = res.data;

      login({ token: data.token, name: data.name });
      storeAuthData(data);
      await mergeCartWithServer(data.token);

      onNext(); // переход к финальному шагу
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h1>Create account</h1>
      <h3>Start your journey with us</h3>

      <div className={styles.form_fields}>
        <InputField
          label="First name"
          id="firstName"
          placeholder="Enter your first name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <InputField
          label="Last name"
          id="lastName"
          placeholder="Enter your last name"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          required
        />
        <InputField
          label="Email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <InputField
          label="Password"
          id="password"
          placeholder="Create a password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <Button type="submit">Register</Button>

      <p>
        Already have an account? <a onClick={onBack}>Log in</a>
      </p>
    </form>
  );
}
