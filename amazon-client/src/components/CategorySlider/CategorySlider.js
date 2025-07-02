import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { Link } from "react-router-dom";
import styles from "./CategorySlider.module.scss";
import SwiperNav from "../SwiperNav/SwiperNav";
import { ArrowRight } from "../../iconComponents";
export default function CategorySlider({ title = "Popular categories" }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("/categories").then((res) => setCategories(res.data));
  }, []);

  return (
    <div className={styles.wrapper}>
      <Swiper
        spaceBetween={20}
        slidesPerView={5}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat.id}>
            <Link to={`/category/${cat.id}`} className={styles.card}>
              <img
                src={cat.imageUrl || "/images/categories/category-placeholder.png"}
                alt={cat.name}
                className={styles.image}
              />
                <p className={styles.title}>{cat.name}</p>
                <span className={styles.link}>See all <ArrowRight></ArrowRight></span>
            </Link>
          </SwiperSlide>
        ))}
        <SwiperNav bordered position="inside" />
      </Swiper>
    </div>
  );
}
