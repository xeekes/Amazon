export default function PriceRange({ value = [0, 1000], onChange }) {
  const [min, max] = Array.isArray(value) ? value : [0, 1000];

  // остальной код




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
