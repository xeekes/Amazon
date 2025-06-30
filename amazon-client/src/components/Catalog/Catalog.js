import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./Catalog.module.scss";
import Button from "../Button/Button";

export default function Catalog({
  title,
  filterParams = {},
  showCategoryFilter = false,
  showMoreButton = false,
  grid = 4,
  batchSize = 8 // Кол-во товаров за 1 подгрузку
}) {
  const [allProducts, setAllProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(batchSize);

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
      .then((res) => {
        setAllProducts(res.data);
        setVisibleProducts(showMoreButton ? res.data.slice(0, batchSize) : res.data);
        setVisibleCount(batchSize);
      })
      .catch((err) => console.error("Ошибка при загрузке товаров", err));
  }, [filterParams, selectedCategory, showMoreButton, batchSize]);

  const handleShowMore = () => {
    const newCount = visibleCount + batchSize;
    setVisibleCount(newCount);
    setVisibleProducts(allProducts.slice(0, newCount));
  };

  return (
    <div className={styles.catalogWrapper}>
      {title && <h2>{title}</h2>}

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

      <div style={{ gridTemplateColumns: `repeat(${grid}, 1fr)` }} className={styles.grid}>
        {visibleProducts.length > 0 ? (
          visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {showMoreButton && visibleCount < allProducts.length && (
     
        <Button variant="secondary" onClick={handleShowMore}>Show More</Button>
      )}
    </div>
  );
}
