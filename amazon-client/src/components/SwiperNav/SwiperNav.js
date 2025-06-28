// components/SwiperNav.jsx
import React from "react";
import { ArrowLeft, ArrowRight } from "../../iconComponents/index"; // или любые другие иконки
import styles from "./SwiperNav.module.scss";

export default function SwiperNav({ bordered = false, position = "inside" }) {
  const navClass = `${styles.navBtn} ${bordered ? styles.bordered : ""} ${
    position === "outside" ? styles.outside : styles.inside
  }`;

  return (
    <>
      <div className={`swiper-button-prev ${navClass} ${styles.prev}`}>
        <ArrowLeft />
      </div>
      <div className={`swiper-button-next ${navClass} ${styles.next}`}>
        <ArrowRight />
      </div>
    </>
  );
}
