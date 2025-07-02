import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useState, useEffect } from "react";
import { useCart } from "./context/CartContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import GlobalLoader from "./components/Loader/Loader";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CheckoutPage from './pages/CheckoutPage';
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import AccountPage from "./pages/AccountPage";
import ProductPage from "./pages/ProductPage";
import AdminPage from "./pages/AdminPage";
import OrdersPage from "./pages/OrdersPage";
import Breadcrumb from "./components/Breadcrumb/Breadcrumb";
import CategoryPage from "./pages/CategoryPage";
import CatalogPage from "./pages/CatalogPage";
import CategoryTree from "./pages/CategoryTree";
import AuthFlow from "./components/AuthFlow/AuthFlow";
import CartModal from "./components/CartModal/CartModal";
import NotFoundPage from "./pages/NotFoundPage";
import SearchPage from "./pages/SearchPage";
// вложенный компонент, в котором уже можно использовать useLocation()
function AppContent() {
  const location = useLocation();
  const hideBreadcrumbOn = ["/", "/login", "/register", "/admin"];
  const { authOpen, authMode, closeAuth } = useAuth();
  const { isCartOpen, closeCart } = useCart();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Эмуляция загрузки, можно заменить на реальные условия
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, []);

  if (loading) {
    return <GlobalLoader />;
  }

  return (
    <div className="wrapper">
      <Header />
      <main className="main">
        {!hideBreadcrumbOn.includes(location.pathname) && <Breadcrumb />}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog/*" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/categoryTree" element={<CategoryTree />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/search" element={<SearchPage />} />


<Route path="/checkout" element={<CheckoutPage />} />

        </Routes>

        {authOpen && <AuthFlow onClose={closeAuth} />}
        {isCartOpen && <CartModal onClose={closeCart} />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
