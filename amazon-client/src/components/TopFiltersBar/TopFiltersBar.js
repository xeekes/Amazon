// components/TopFiltersBar/TopFiltersBar.jsx
import SortDropdown from "../SortDropdown/SortDropdown";
import PriceRange from "../PriceRange/PriceRange";
import RatingFilter from "../RatingFilter/RatingFilter";
import styles from "./TopFiltersBar.module.scss";

export default function TopFiltersBar({ sort, setSort, priceRange, setPriceRange, rating, setRating }) {
  return (
    <div className={styles.topFilters}>
      <SortDropdown sort={sort} onChange={setSort} />
      <PriceRange value={priceRange} onChange={setPriceRange} />
      <RatingFilter selected={rating} onChange={setRating} />
    </div>
  );
}
