import styles from "./PriceRange.module.scss";

export default function PriceRange({ value = [0, 1000], onChange }) {
  const [min, max] = Array.isArray(value) ? value : [0, 1000];

  const handleMinChange = (e) => {
    const val = Math.max(0, +e.target.value);
    onChange([val, max]);
  };

  const handleMaxChange = (e) => {
    const val = Math.max(min, +e.target.value);
    onChange([min, val]);
  };

  return (
    <div className={styles.priceRange}>
      <div className={styles.header}>
        <label>Price</label>
        <span className={styles.arrow}>⌃</span>
      </div>

      <div className={styles.inputs}>
        <input
          type="number"
          value={min}
          onChange={handleMinChange}
          className={styles.input}
        />
        <span className={styles.dash}>—</span>
        <input
          type="number"
          value={max}
          onChange={handleMaxChange}
          className={styles.input}
        />
        <button className={styles.saveBtn} onClick={() => onChange([min, max])}>
          Save
        </button>
      </div>

      <div className={styles.sliderWrapper}>
        <input
          type="range"
          min="0"
          max="1000"
          value={min}
          onChange={(e) => onChange([+e.target.value, max])}
          className={styles.slider}
        />
        <input
          type="range"
          min="0"
          max="1000"
          value={max}
          onChange={(e) => onChange([min, +e.target.value])}
          className={styles.slider}
        />
      </div>
    </div>
  );
}
