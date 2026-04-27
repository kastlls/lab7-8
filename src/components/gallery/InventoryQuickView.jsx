export default function InventoryQuickView({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box large" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{item.inventory_name}</h2>
        {item.photo && <img src={item.photo} alt="Preview" className="quick-view-img" />}
        <p>{item.description}</p>
      </div>
    </div>
  );
}