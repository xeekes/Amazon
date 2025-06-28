import { React, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";
import Logo from "../../iconComponents/Logo";
import {
  Facebook,
  Instagram,
  Telegram,
  Gmail,
  X,
} from "../../iconComponents/index";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_mainrow}>
        <div className={`container ${styles.footer_container}`}>
          <div className={styles.mainrow_content}>
            <div className={styles.footer_column}>
              <p>Support</p>
              <p>Contact Us</p>
              <p>FAQ</p>
            </div>
            <div className={styles.footer_column}>
              <p>Legal notice</p>
              <p>Terms and Conditions</p>
              <p>License agreement</p>
              <p>Privacy Policy</p>
            </div>
            <div className={styles.footer_column}>
              <p>Social media</p>
              <div className={styles.social_media}>
                <Link to="https://www.facebook.com/" target="_blank">
                  <Facebook />
                </Link>
                <Link to="https://www.instagram.com/" target="_blank">
                  <Instagram />
                </Link>
                <Link to="https://twitter.com/" target="_blank">
                  <Telegram />
                </Link>
                <Link to="https://www.x.com/" target="_blank">
                  <X />
                </Link>
                <Link to="https://www.gmail.com/" target="_blank">
                  <Gmail />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.footer_bottomrow}>
        <div className={`container`}>
          <div className={styles.footer_bottomrow_content}>
            <Link to="/" className={styles.logoLink}>
              <Logo className={styles.logo}></Logo>
            </Link>
            <p>© 2024 Du Soleil. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
