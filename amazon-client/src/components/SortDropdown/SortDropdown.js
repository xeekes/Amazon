export default function SortDropdown({ sort, onChange }) {
  return (
    <div className="sort-dropdown">
      <label htmlFor="sort">Sort by</label>
      <select id="sort" value={sort} onChange={(e) => onChange(e.target.value)}>
        <option value="expensive">Expensive to cheap</option>
        <option value="cheap">Cheap to expensive</option>
        <option value="rating">Highest rating</option>
      </select>
    </div>
  );
}
