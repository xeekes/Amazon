import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "../../api/axios";
import styles from "./SidebarMenu.module.scss";
import {
  Settings,
  Faq,
  Exit,
  Category,
  Close,
} from "../../iconComponents/index";
import Button from "../Button/Button";
import avatar from "../../images/avatar-placeholder.webp"; // <-- добавить
export default function SidebarMenu({ onClose }) {
  const [categories, setCategories] = useState([]);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const { user, logout, openLogin, openRegister } = useAuth();
  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 300); // подожди анимацию
  };
  useEffect(() => {
    axios
      .get("/categories/tree")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Failed to load categories", err));
  }, []);
  useEffect(() => {
    const escHandler = (e) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", escHandler);
    return () => document.removeEventListener("keydown", escHandler);
  }, []);
  const toggleCatalog = () => setCatalogOpen((prev) => !prev);
  console.log(user);
  
  return (
    <div
      className={`${styles.overlay} ${closing ? styles.closing : ""}`}
      onClick={handleClose}
    >
      <div className={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.userBlock}>
          {user ? (
            <>
              <div className={styles.userBlock_toprow}>
                <img
                  src={user.avatar || avatar}
                  alt="avatar"
                  className={styles.avatar}
                />


                <div className={styles.closeButton} onClick={handleClose}>
                  <Close />
                </div>
              </div>

              <p className={styles.name}>{user.name}</p>
              {/* <span className={styles.role}>{user.role}</span> */}
            </>
          ) : (
            <>
              <div className={styles.userBlock_toprow}>
                <img src={avatar} alt="avatar" className={styles.avatar} />
                <div className={styles.closeButton} onClick={handleClose}>
                  <Close />
                </div>
              </div>

              <p className={styles.guest_title}>Not signed in</p>
              <p className={styles.guest_sub}>
                Log in to enjoy a more pleasant experience
              </p>
              <Button variant="primary" onClick={openRegister}>
                Sign up
              </Button>
              <Button variant="secondary" onClick={openLogin}>
                Login
              </Button>
            </>
          )}
        </div>
        <hr></hr>
        <div className={styles.menu}>
          <div className={styles.menuItem} onClick={toggleCatalog}>
            <Category></Category>
            <span> Product catalog</span>
            <span>{catalogOpen ? "▴" : "▾"}</span>
          </div>
          {catalogOpen && (
            <>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  onClick={onClose}
                  to={`/category/${cat.id}`}
                  className={styles.subItem}
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                to="/catalog"
                onClick={onClose}
                className={styles.seeAllBtn}
              >
                <Button variant="secondary">See all</Button>
              </Link>
            </>
          )}

          <hr></hr>

          <Link to="/settings" onClick={onClose} className={styles.menuItem}>
            <Settings></Settings> Settings
          </Link>
          <Link to="/faq" onClick={onClose} className={styles.menuItem}>
            <Faq></Faq> Help & FAQ
          </Link>
          <hr></hr>
          {user && (
            <button
              onClick={() => {
                onClose();
                logout();
              }}
              className={styles.menuItem}
            >
              {" "}
              <Exit></Exit> Log out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
