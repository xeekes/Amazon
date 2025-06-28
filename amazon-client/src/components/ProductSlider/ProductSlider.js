import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../ProductCard/ProductCard";
import SwiperNav from "../SwiperNav/SwiperNav"; // Импортируем компонент SwiperNav
import styles from "./ProductSlider.module.scss";
export default function ProductSlider({
  title,
  categoryId,
  type,
  cardSmall = false,
}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let url = "/products";

    if (type === "trending") url = "/products/trending";
    else if (type === "sale") url = "/products?hasDiscount=true";
    else if (categoryId) url = `/products?categoryId=${categoryId}`;

    axios
      .get(url)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Failed to load products", err));
  }, [categoryId, type]);

  return (
    <div className={styles.productSlider_wrapper}>
      <h2>{title}</h2>
      <Swiper
        className={styles.slider}
        spaceBetween={20}
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
          1450: {
            slidesPerView: 6,
          },
        }}
        loop
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} small={cardSmall} />
          </SwiperSlide>
        ))}
        <SwiperNav bordered position="inside" />
      </Swiper>
    </div>
  );
}
