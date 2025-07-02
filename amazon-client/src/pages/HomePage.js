import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules"; // ✅ импорт Navigation
import "swiper/css";
import "swiper/css/navigation";
import { ArrowLeft, ArrowRight, Category } from "../iconComponents/index";
import axios from "../api/axios";
import { useEffect, useState } from "react";
import styles from "./HomePage.module.scss";
import SwiperNav from "../components/SwiperNav/SwiperNav"; // Импортируем компонент SwiperNav
import ProductSlider from "../components/ProductSlider/ProductSlider"; // Импортируем компонент ProductSlider
import CategorySlider from "../components/CategorySlider/CategorySlider";
import Button from "../components/Button/Button"; // Импортируем компонент Button
import textBg from "../images/auth-banner-text-bg.png";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const [banners, setBanners] = useState([]);
  const { user, openLogin, openRegister } = useAuth();

  useEffect(() => {
    axios
      .get("/banners")
      .then((res) => setBanners(res.data))
      .catch((err) => console.error("Failed to load banners", err));
  }, []);

  return (
    <div className={`container ${styles.home_container}`}>
      <Swiper
        className={`${styles.slider} ${styles.mainSlider}`}
        spaceBetween={30}
        autoplay={{ delay: 1000, disableOnInteraction: false }}
        slidesPerView={1}
        loop
        modules={[Navigation]} // ✅ подключаем модуль
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <a href={banner.link}>
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className={styles.banner_image}
              />
            </a>
          </SwiperSlide>
        ))}

        <SwiperNav bordered={true} position="inside" />
      </Swiper>
      <CategorySlider title="Popular categories" filter="popular" />
      <ProductSlider cardSmall={true} title="Trending Now" type="trending" />
      <CategorySlider title="All categories" />
      <ProductSlider cardSmall={true} title="On Sale" type="sale" />
      {!user && (
        <div className={styles.auth_section}>
          <div className={styles.auth_section_text_wrapper}>
            <div className={styles.auth_section_text}>
              <img src={textBg} alt="auth section" />
              <div className={styles.auth_section_text_inner}>
                <h1>Abundance of goods</h1>
                <p>Join, choose and buy with confidence!</p>
                <div className={styles.auth_section_buttons}>
                  <Button variant="primary" onClick={openRegister}>
                    Sign up
                  </Button>
                  <Button variant="secondary" onClick={openLogin}>
                    Login
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
