import { useState } from "react";

export default function RatingFilter({ selected = [], onChange }) {
  const ratings = [5, 4, 3, 2, 1];

  const toggle = (value) => {
    const updated = selected.includes(value)
      ? selected.filter((r) => r !== value)
      : [...selected, value];
    onChange(updated);
  };

  return (
    <div>
      <label>Customer reviews</label>
      {ratings.map((r) => (
        <label key={r}>
          <input
            type="checkbox"
            checked={selected.includes(r)}
            onChange={() => toggle(r)}
          />
          {"★".repeat(r)}
          {"☆".repeat(5 - r)}
        </label>
      ))}
    </div>
  );
}
