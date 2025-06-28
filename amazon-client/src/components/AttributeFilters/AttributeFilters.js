// components/AttributeFilters.jsx

import styles from "./AttributeFilters.module.scss";
import AttributeFilterBlock from "../AttributeFilterBlock/AttributeFilterBlock";
export default function AttributeFilters({
  attributes,
  filters,
  onFilterChange,
}) {
  return (
    <div className={styles.filtersWrapper}>
      {attributes.map((attr) => (
        <AttributeFilterBlock
          key={attr.id}
          title={attr.name}
          values={attr.values}
          selectedValues={filters[attr.name] || []}
          onChange={(value) => onFilterChange(attr.name, value)}
        />
      ))}
    </div>
  );
}
