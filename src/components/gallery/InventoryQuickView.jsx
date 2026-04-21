export default function InventoryQuickView({ item, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.6)"
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "#fff",
        padding: 20,
        margin: "100px auto",
        width: 300
      }}>
        <h3>{item.inventory_name}</h3>
        <p>{item.description}</p>
        {item.photo && <img src={item.photo} width="100%" />}
      </div>
    </div>
  );
}