import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";
import styles from "./CategorySlider.module.scss";
import SwiperNav from "./SwiperNav";

export default function CategorySlider() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("/categories").then((res) => setCategories(res.data));
  }, []);

  return (
    <div className={styles.wrapper}>
      <h2>Categories</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={4}
        loop
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat.id}>
            <Link to={`/category/${cat.id}`} className={styles.categoryCard}>
              <div className={styles.cardContent}>{cat.name}</div>
            </Link>
          </SwiperSlide>
        ))}
        <SwiperNav bordered position="inside" />
      </Swiper>
    </div>
  );
}
