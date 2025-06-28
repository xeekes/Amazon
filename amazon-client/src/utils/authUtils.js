import axios from "../api/axios";

// Сохраняет токен и юзера
export const storeAuthData = ({ token, name }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("userName", name);
};

// Объединяет корзину из localStorage с сервером
export const mergeCartWithServer = async (token) => {
  const rawCart = JSON.parse(localStorage.getItem("cart")) || [];
  if (rawCart.length === 0) return;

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
};

// Универсальная обработка ошибок
export const getAuthErrorMessage = (error) => {
  if (error?.response?.status === 401) {
    return "Invalid email or password";
  }

  return "Something went wrong. Please try again.";
};
