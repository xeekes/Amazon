import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import ProductPage from "./pages/ProductPage";
import AdminPage from "./pages/AdminPage";
import OrdersPage from "./pages/OrdersPage";
import Breadcrumb from "./components/Breadcrumb/Breadcrumb";
import CategoryPage from "./pages/CategoryPage";
import CatalogPage from "./pages/CatalogPage";
import CategoryTree from "./pages/CategoryTree";
import AuthFlow from "./components/AuthFlow/AuthFlow";
// вложенный компонент, в котором уже можно использовать useLocation()
function AppContent() {
  const location = useLocation();
  const hideBreadcrumbOn = ["/", "/login", "/register", "/admin"];
  const { authOpen, authMode, closeAuth } = useAuth();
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
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="*" element={<h2>Page not found</h2>} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/categoryTree" element={<CategoryTree />} />
        </Routes>
        {authOpen && <AuthFlow onClose={closeAuth} />}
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
