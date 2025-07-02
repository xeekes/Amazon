import { useState } from "react";
import styles from "./ProductsWithFilters.module.scss";
import SortDropdown from "../SortDropdown/SortDropdown";
import RatingFilter from "../RatingFilter/RatingFilter";
import ProductList from "../ProductList/ProductList";
import { ArrowDown } from "../../iconComponents";
import { StarEmpty, StarFull } from "../../iconComponents"; // путь к иконкам
import { ProductQuantity3, ProductQuantity5 } from "../../iconComponents";
import { useRef, useEffect } from "react";
import Button from "../Button/Button";
export default function ProductsWithFilters({
  attributes,
  
  filters,
  onFilterChange,
  sort,
  setSort,
  priceRange,
  setPriceRange,
  rating,
  setRating,
  products,
}) {
  const [searchTerms, setSearchTerms] = useState({});
const progressRef = useRef(null);
const priceGap = 1000;
const [gridSize, setGridSize] = useState(3);

  const [min, max] = priceRange;
const prices = products.map((p) => p.price);
const minLimit = Math.min(...prices);
const maxLimit = Math.max(...prices);
const ratings = [5, 4, 3, 2, 1];

//   const toggle = (value) => {
//     const updated = selected.includes(value)
//       ? selected.filter((r) => r !== value)
//       : [...selected, value];
//     onChange(updated);
//   }
  const handleMinChange = (e) => {
    const val = Math.max(0, +e.target.value);
    setPriceRange([val, max]);
  };

  const handleMaxChange = (e) => {
    const val = Math.max(min, +e.target.value);
    setPriceRange([min, val]);
  };
  
const handleMinSlider = (e) => {
  const value = +e.target.value;
  if (max - value >= priceGap) {
    setPriceRange([value, max]);
  }
};

const handleMaxSlider = (e) => {
  const value = +e.target.value;
  if (value - min >= priceGap) {
    setPriceRange([min, value]);
  }
};

const handleMinInput = (e) => {
  const value = +e.target.value;
  if (max - value >= priceGap && value >= 0) {
    setPriceRange([value, max]);
  }
};

const handleMaxInput = (e) => {
  const value = +e.target.value;
  if (value - min >= priceGap && value <= 10000) {
    setPriceRange([min, value]);
  }
};

const changeGridSize = (size) => {
  setGridSize(size)
}

useEffect(() => {
  if (progressRef.current) {
    const left = (min / 10000) * 100;
    const right = 100 - (max / 10000) * 100;
    progressRef.current.style.left = `${left}%`;
    progressRef.current.style.right = `${right}%`;
  }
}, [min, max]);

  const handleSearchChange = (attrName, value) => {
    setSearchTerms((prev) => ({
      ...prev,
      [attrName]: value,
    }));
  };


  return (
    <div className={styles.layout}>
      <aside className={styles.filtersWrapper}>
        {/* ---------- PRICE RANGE ---------- */}
        <div className={`${styles.priceRange} ${styles.filterBlock}`}>
            <div className={styles.header}>
                <h3>Price</h3>
                <ArrowDown></ArrowDown>
            </div>

          <div className={styles.inputs}>
            <input
              type="number"
              value={min}
              onChange={handleMinSlider}
              className={styles.input}
            />
            <span className={styles.dash}>—</span>
            <input
              type="number"
              value={max}
              onChange={handleMaxChange}
              className={styles.input}
            />
            <Button onClick={() => setPriceRange([min, max])}>Save</Button>

          </div>
            <div className={styles.sliderWrapper}>
  <div className={styles.slider}>
    <div className={styles.progress} ref={progressRef}></div>
  </div>
  <div className={styles.rangeInput}>
    <input
      type="range"
      className="range-min"
      min="0"
      max="10000"
      value={min}
      step="100"
      onChange={handleMinSlider}
    />
    <input
      type="range"
      className="range-max"
      min="0"
      max="10000"
      value={max}
      step="100"
      onChange={handleMaxSlider}
    />
  </div>
            </div>


        </div>

<div className={`${styles.filterBlock} ${styles.ratings}`}>
  <div className={styles.header}>
    <h3>Customer reviews</h3>
    <ArrowDown />
  </div>
  {ratings.map((r) => (
  <label key={r} className={styles.checkboxLabel}>
    <input
      type="checkbox"
      checked={rating.includes(r)}
      onChange={() => {
        const updated = rating.includes(r)
          ? rating.filter((v) => v !== r)
          : [...rating, r];
        setRating(updated);
      }}
    />
    <span className={styles.stars}>
      {[...Array(r)].map((_, i) => (
        <StarFull/>
      ))}
      {[...Array(5 - r)].map((_, i) => (
        <StarEmpty />
      ))}
    </span>
  </label>
))}

</div>



        {/* ---------- ATTRIBUTE FILTERS ---------- */}
        {attributes.map((attr) => {
          const search = searchTerms[attr.name] || "";
          const filteredValues = attr.values.filter((val) =>
            val.toLowerCase().includes(search.toLowerCase())
          );

          return (
            <div key={attr.name} className={styles.filterBlock}>
                <div className={styles.header}>
                    <h3>{attr.name}</h3>
                    <ArrowDown></ArrowDown>
                </div>
              
              <input
                type="text"
                placeholder="Search..."
                className={styles.searchInput}
                value={search}
                onChange={(e) =>
                  handleSearchChange(attr.name, e.target.value)
                }
              />
              <div className={styles.options}>
                {filteredValues.map((value, index) => (
                  <label
                    key={`${attr.name}-${value}-${index}`}
                    className={styles.checkboxLabel}
                  >
                    <input
                      type="checkbox"
                      checked={filters[attr.name]?.includes(value) || false}
                      onChange={() => onFilterChange(attr.name, value)}
                    />
                    {value}
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </aside>

      <section className={styles.products}>
<div className={styles.topFilters}>
  <div className={styles.left}>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="expensive">10 filters applied <ArrowDown /></option>
      </select>

  </div>

  <div className={styles.right}>
    <div className={styles.sortDropdown}>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="expensive">Expensive to cheap</option>
        <option value="cheap">Cheap to expensive</option>
        <option value="rating">Highest rating</option>
      </select>
    </div>

    <div className={styles.gridToggle}>
      <button
        onClick={() => changeGridSize(3)}
        className={`${styles.gridBtn} ${gridSize === 3 ? styles.active : ""}`}
      >
        <ProductQuantity3 />
      </button>
      <button
        onClick={() => changeGridSize(5)}
        className={`${styles.gridBtn} ${gridSize === 5 ? styles.active : ""}`}
      >
        <ProductQuantity5 />
      </button>

    </div>
  </div>
</div>


        <ProductList products={products} grid={gridSize} />

      </section>
    </div>
  );
}
