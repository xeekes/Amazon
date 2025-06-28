export default function PriceRange({ value, onChange }) {
  const [min, max] = value;

  return (
    <div>
      <label>Price</label>
      <div>
        <input
          type="number"
          value={min}
          onChange={(e) => onChange([+e.target.value, max])}
        />
        —
        <input
          type="number"
          value={max}
          onChange={(e) => onChange([min, +e.target.value])}
        />
        <button onClick={() => onChange([min, max])}>Save</button>
      </div>
    </div>
  );
}
