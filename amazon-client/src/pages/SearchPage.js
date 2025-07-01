import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import qs from "qs";
import axios from "../api/axios";

import ProductCard from "../components/ProductCard/ProductCard";
import AttributeFilters from "../components/AttributeFilters/AttributeFilters";
import SortDropdown from "../components/SortDropdown/SortDropdown";
import PriceRange from "../components/PriceRange/PriceRange";
import RatingFilter from "../components/RatingFilter/RatingFilter";
import styles from "./CategoryPage.module.scss";

export default function SearchPage() {
  const [params] = useSearchParams();
  const keyword = params.get("q");
const [filtersReady, setFiltersReady] = useState(false);
  const [products, setProducts] = useState([]);
  const [attributes, setAttributes] = useState([]);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("expensive");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [rating, setRating] = useState([]);




const fetchAttributes = async () => {
  try {
    const res = await axios.get("/products/attributes/all");
    setAttributes(res.data);

    const initialFilters = {};
    res.data.forEach((attr) => {
      initialFilters[attr.name] = [];
    });
    setFilters(initialFilters);
    setFiltersReady(true); // ✅ Готово к запросу продуктов
  } catch (err) {
    console.error("Failed to load attributes:", err);
  }
};
  const fetchProducts = async () => {
    console.log("Products Fetched");
    
    try {
      if (!keyword) {
        setProducts([]);
        return;
      }
      
const cleanFilters = Object.fromEntries(
  Object.entries(filters).filter(([_, arr]) => arr.length > 0)
);
const queryParams = {
  query: keyword,
  sort,
  minPrice: priceRange[0],
  maxPrice: priceRange[1],
  rating,
  filters: JSON.stringify(cleanFilters),
};

      const serialized = qs.stringify(queryParams, {
        arrayFormat: "brackets",
        encode: false,
      });

      console.log("📦 Serialized query", serialized);
      setProducts([]);
      const res = await axios.get(`/products/search-filtered?${serialized}`);

      console.log("✅ Products loaded:", res.data);
      setProducts(res.data);
    } catch (error) {
      console.error("❌ Ошибка при загрузке товаров:", error);
    }
  };

  const handleFilterChange = (attrName, value) => {
    setFilters((prev) => {
      const current = prev[attrName] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [attrName]: updated };
    });
  };

useEffect(() => {
  fetchAttributes();
}, []);

useEffect(() => {
  if (!keyword || !filtersReady) return;
  fetchProducts();
}, [keyword, filters, sort, priceRange, rating, filtersReady]);

  return (
    <section className={styles.categoryPage}>
      <div className={`container ${styles.categoryPage_container}`}>
        <h1>Search results for "{keyword}"</h1>
        <div className={styles.layout}>
          <AttributeFilters
            attributes={attributes}
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          <section className={styles.products}>
            <SortDropdown sort={sort} onChange={setSort} />
            <PriceRange value={priceRange} onChange={setPriceRange} />
            <RatingFilter selected={rating} onChange={setRating} />
            {products.length === 0 ? (
              <p>No products found.</p>
            ) : (
              <>
                {products.map((product) => {
                  console.log("🧱 product", product);
                  return <ProductCard key={product.id} product={product} />;
                })}
              </>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
