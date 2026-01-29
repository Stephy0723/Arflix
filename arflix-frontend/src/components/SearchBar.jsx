import "../styles/search.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-section">
      <h3 className="search-title">Buscar</h3>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar películas, series..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
