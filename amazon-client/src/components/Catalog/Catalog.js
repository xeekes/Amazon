import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./Catalog.module.scss";

export default function Catalog({
  title = "Catalog",
  filterParams = {},
  showCategoryFilter = false,
}) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    if (showCategoryFilter) {
      axios
        .get("/categories")
        .then((res) => setCategories(res.data))
        .catch((err) => console.error("Ошибка при загрузке категорий", err));
    }
  }, [showCategoryFilter]);

  useEffect(() => {
    const params = {
      ...filterParams,
      ...(selectedCategory && { categoryId: selectedCategory }),
    };

    const query = new URLSearchParams(params).toString();

    axios
      .get(`/products?${query}`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Ошибка при загрузке товаров", err));
  }, [filterParams, selectedCategory]);

  return (
    <div className={styles.catalogWrapper}>
      <h2>{title}</h2>

      {showCategoryFilter && (
        <div className={styles.filter}>
          <label htmlFor="category">Filter by category:</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className={styles.grid}>
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}
