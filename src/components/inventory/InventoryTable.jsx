import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getInventory, deleteInventory } from "../../services/inventoryApi";
import ConfirmModal from "../ConfirmModal";

export default function InventoryTable() {
  const nav = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    setData(getInventory());
    setLoading(false);
  }, []);

  if (loading) return <div className="state">Loading...</div>;
  if (!data.length) return <div className="state">Empty</div>;

  const confirmDelete = () => {
    setData(deleteInventory(toDelete));
    setToDelete(null);
  };

  return (
    <div className="page">
      <h2>Inventory</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Photo</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map(i => (
            <tr key={i.id}>
              <td>{i.inventory_name}</td>
              <td>{i.description}</td>
              <td>
                {i.photo ? <img src={i.photo} className="thumb" /> : "—"}
              </td>
              <td>
                <button onClick={() => nav(`/details/${i.id}`)}>View</button>
                <button onClick={() => nav(`/edit/${i.id}`)}>Edit</button>
                <button onClick={() => setToDelete(i.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {toDelete && (
        <ConfirmModal
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}