import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import styles from "./CategoryPage.module.scss";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import ProductsWithFilters from "../components/ProductsWithFilters/ProductsWithFilters";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [attributes, setAttributes] = useState([]);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("expensive");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [rating, setRating] = useState([]);

  const fetchAttributes = async () => {
    const res = await axios.get(`/products/attributes/${categoryId}`);
    setAttributes(res.data);

    const initialFilters = {};
    res.data.forEach((attr) => (initialFilters[attr.name] = []));
    setFilters(initialFilters);
  };

  const fetchProducts = async () => {
    const query = new URLSearchParams();
    query.append("categoryId", categoryId);
    query.append("includeSubcategories", "true");
    query.append("sort", sort);
    query.append("minPrice", priceRange[0]);
    query.append("maxPrice", priceRange[1]);
    rating.forEach((r) => query.append("rating[]", r));
    Object.entries(filters).forEach(([key, values]) => {
      values.forEach((value) => query.append(`filters[${key}]`, value));
    });

    const res = await axios.get(`/products/filtered?${query.toString()}`);
    setProducts(res.data);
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
    if (!categoryId) return;

    setCategory(null);
    setSubcategories([]);
    setProducts([]);
    setAttributes([]);
    setFilters({});

    const fetchCategoryData = async () => {
      try {
        const res = await axios.get(`/categories/${categoryId}`);
        setCategory(res.data);
        setSubcategories(res.data.subcategories || []);
        await fetchAttributes();
        await fetchProducts();
      } catch (error) {
        console.error("Failed to load category", error);
      }
    };

    fetchCategoryData();
  }, [categoryId]);

  useEffect(() => {
    if (category && subcategories.length === 0) {
      fetchProducts();
    }
  }, [filters, sort, priceRange, rating]);

  return (
    <section className={styles.categoryPage}>
      <div className={`container ${styles.categoryPage_container}`}>
        <h1>{category?.name || "Category"}</h1>

        {subcategories.length > 0 && (
          <div className={styles.subcategoryCards}>
            {subcategories.map((sub) => (
              <CategoryCard key={sub.id} category={sub} />
            ))}
          </div>
        )}

        <ProductsWithFilters
          attributes={attributes}
          filters={filters}
          onFilterChange={handleFilterChange}
          sort={sort}
          setSort={setSort}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          rating={rating}
          setRating={setRating}
          products={products}
        />
      </div>
    </section>
  );
}
