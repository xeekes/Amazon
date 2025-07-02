import { React, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.scss";
import { useAuth } from "../../context/AuthContext";
import CartModal from "../CartModal/CartModal";
import Button from "../Button/Button";
import Cart from "../../iconComponents/CartEmpty";
import User from "../../iconComponents/User";
import { Search, Logo, Menu } from "../../iconComponents/index";
import { useNavigate } from "react-router-dom";

import AuthFlow from "../AuthFlow/AuthFlow";

import SidebarMenu from "../SidebarMenu/SidebarMenu"; // <-- добавить

export default function Header() {
  const { user } = useAuth();
  const [burgerOpen, setBurgerOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const toggleMenu = () => setBurgerOpen(!burgerOpen);
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
  const handleUserClick = () => {
    if (user) {
      navigate("/account");
    } else {
      setAuthOpen(true);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };
  return (
    <>
      <header className={styles.header}>
        {burgerOpen && <SidebarMenu onClose={() => setBurgerOpen(false)} />}
        <div className={`container ${styles.header_container}`}>
          <div className={styles.header_logoMenu}>
            <div
              className={`${styles.burger} ${burgerOpen ? styles.open : ""}`}
              onClick={toggleMenu}
            >
              <Menu />
            </div>

            <Link to="/" className={styles.logoLink}>
              <Logo className={styles.logo}></Logo>
            </Link>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              className={styles.search_input}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              placeholder="Search"
            ></input>
            <Button
              type="submit"
              onlyIcon={true}
              icon={<Search></Search>}
              variant="primary"
            />
          </form>
          <div className={styles.header_icons}>
            <button onClick={handleUserClick} className={styles.account}>
              <User />
            </button>
            <Link to="#" className={styles.cart} onClick={() => setCartOpen(true)}>
              <Cart />
            </Link>
          </div>
        </div>
      </header>
      {cartOpen && <CartModal onClose={() => setCartOpen(false)} />}
      {authOpen && <AuthFlow onClose={() => setAuthOpen(false)} />}
    </>
  );
}
