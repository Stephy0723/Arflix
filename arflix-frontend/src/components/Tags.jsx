import "../styles/tags.css";

export default function Tags({ tags, activeTag, onSelect }) {
  return (
    <div className="tags-section">
      <h3 className="tags-title">Categorías</h3>

      <div className="tags">
        {tags.map(tag => (
          <button
            key={tag}
            className={`tag ${activeTag === tag ? "active" : ""}`}
            onClick={() => onSelect(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
