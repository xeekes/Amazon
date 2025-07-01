import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";
import AttributeFilters from "../components/AttributeFilters/AttributeFilters";
import styles from "./CategoryPage.module.scss";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import SortDropdown from "../components/SortDropdown/SortDropdown";
import PriceRange from "../components/PriceRange/PriceRange";
import RatingFilter from "../components/RatingFilter/RatingFilter";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [sort, setSort] = useState("expensive");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [rating, setRating] = useState([]);
  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [attributes, setAttributes] = useState([]);
  const [filters, setFilters] = useState({});

  const fetchAttributes = async () => {
    const res = await axios.get(`/products/attributes/${categoryId}`);
    setAttributes(res.data);

    const initialFilters = {};
    res.data.forEach((attr) => (initialFilters[attr.name] = []));
    setFilters(initialFilters);
  };

  const fetchSubcategoryProducts = async (subcats) => {
    const allProductPromises = subcats.map((subcat) =>
      axios.get(`/products/filtered?categoryId=${subcat.id}`)
    );

    const responses = await Promise.all(allProductPromises);
    const allProducts = responses.flatMap((res) => res.data);
    setProducts(allProducts);
  };

const fetchProducts = async () => {
  const query = new URLSearchParams();
  query.append("categoryId", categoryId);
  query.append("includeSubcategories", "true"); // <== важно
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
      await fetchProducts(); // загрузи начальные товары
    } catch (error) {
      console.error("Failed to load category", error);
    }
  };

  fetchCategoryData();
}, [categoryId]); // ❗ только categoryId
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
<div className={styles.layout}>
  <AttributeFilters
    attributes={attributes}
    filters={filters}
    onFilterChange={handleFilterChange}
  />
  <section className={styles.products}>
    <SortDropdown sort={sort} onChange={setSort} />
    {products.length === 0 ? (
      <p>No products found</p>
    ) : (
      products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))
    )}
  </section>
</div>
      </div>
    </section>
  );
}
