import { useState } from "react";
import styles from "./AttributeFilterBlock.module.scss";

export default function AttributeFilterBlock({
  title,
  values,
  selectedValues,
  onChange,
}) {
  const [search, setSearch] = useState("");

  const filteredValues = values.filter((val) =>
    val.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheckboxChange = (value) => {
    onChange(value);
  };

  return (
    <div className={styles.filterBlock}>
      <h3>{title}</h3>
      <input
        type="text"
        placeholder="Search..."
        className={styles.searchInput}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className={styles.options}>
{filteredValues.map((value, index) => (
  <label key={`${title}-${value}-${index}`} className={styles.checkboxLabel}>

            <input
              type="checkbox"
              checked={selectedValues?.includes(value) || false}
              onChange={() => handleCheckboxChange(value)}
            />
            {value}
          </label>
        ))}
      </div>
    </div>
  );
}
