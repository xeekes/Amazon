// src/components/CategoryCard/CategoryCard.jsx
import { Link } from "react-router-dom";
import styles from "./CategoryCard.module.scss";

export default function CategoryCard({ category }) {
  return (
    <div className={styles.card}>
      <img
        src={`../${category.imageUrl}` || "/images/categories/default.webp"}
        alt={category.name}
      />
      <div className={styles.content}>
        <h4>{category.name}</h4>
        <p>{category.description || "Explore top products"}</p>
        <Link to={`/category/${category.id}`} className={styles.link}>
          See all <span>→</span>
        </Link>
      </div>
    </div>
  );
}
