export default function InventoryCard({ item, onOpen, onToggleFav, isFav }) {
  return (
    <div className="card">
      <div className="card-img-container" onClick={onOpen}>
        {item.photo ? <img src={item.photo} alt={item.inventory_name} /> : <div className="img-placeholder" />}
      </div>
      <div className="card-info">
        <h3>{item.inventory_name}</h3>
        <button className={`fav-btn ${isFav ? "active" : ""}`} onClick={(e) => {
          e.stopPropagation();
          onToggleFav(item);
        }}>
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}