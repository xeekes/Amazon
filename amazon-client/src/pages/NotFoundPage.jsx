// src/pages/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from "./NotFoundPage.module.scss";
import Button from "../components/Button/Button";
import image from '../images/404.png'
const NotFoundPage = () => {
  return (
    <div className={styles.window} style={{ textAlign: 'center', padding: '4rem' }}>
      <div className={styles.inner}>
        <img src={image}></img>
        <h3>This page has gone fishing...</h3>
        <Link to="/">
          <Button>Return to main page</Button>
        </Link>
      </div>

    </div>
  );
};

export default NotFoundPage;
