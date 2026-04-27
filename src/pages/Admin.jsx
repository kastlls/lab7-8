import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getInventory, deleteInventory } from "../services/inventoryApi";
import ConfirmModal from "../components/inventory/ConfirmModal";
import InventoryQuickView from "../components/gallery/InventoryQuickView";

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);

  const loadData = () => {
    setLoading(true);
    getInventory().then(data => {
      setItems(data);
      setLoading(false);
    });
  };

  useEffect(() => loadData(), []);

  const handleDelete = async () => {
    await deleteInventory(deletingId);
    setItems(items.filter(i => i.id !== deletingId));
    setDeletingId(null);
  };

  if (loading) return <p className="state">Завантаження...</p>;

  return (
    <div>
      <div className="header">
        <h2>Управління інвентарем</h2>
        <Link to="/admin/create" className="btn">✚ Створити позицію</Link>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Фото</th>
            <th>Назва</th>
            <th>Опис</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.photo ? <img src={item.photo} className="thumb" alt="thumb"/> : "Немає"}</td>
              <td>{item.inventory_name}</td>
              <td>{item.description}</td>
              <td className="actions">
                <button onClick={() => setViewingItem(item)}>Деталі</button>
                <Link to={`/admin/edit/${item.id}`} className="btn-link">Редагувати</Link>
                <button className="danger" onClick={() => setDeletingId(item.id)}>Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {deletingId && <ConfirmModal onConfirm={handleDelete} onCancel={() => setDeletingId(null)} />}
      <InventoryQuickView item={viewingItem} onClose={() => setViewingItem(null)} />
    </div>
  );
}