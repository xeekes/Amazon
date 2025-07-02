import { useState, useEffect } from "react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.scss";
import Button from "../Button/Button";

export default function ProductList({
  products = [],
  grid = 4,
  showTitle = false,
  title = "",
  showMoreButton = false,
  batchSize = 8,
}) {
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const [visibleProducts, setVisibleProducts] = useState([]);

  useEffect(() => {
    setVisibleProducts(products.slice(0, visibleCount));
  }, [products, visibleCount]);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + batchSize);
  };

  return (
    <div className={styles.catalogWrapper}>
      {showTitle && <h2>{title}</h2>}

      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${grid}, 1fr)` }}
      >
        {visibleProducts.length > 0 ? (
          visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {showMoreButton && visibleCount < products.length && (
        <div className={styles.showMoreWrapper}>
          <Button variant="secondary" onClick={handleShowMore}>
            Show More
          </Button>
        </div>
      )}
    </div>
  );
}
