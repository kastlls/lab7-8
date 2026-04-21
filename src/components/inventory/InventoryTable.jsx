import { useNavigate } from "react-router-dom";
import { getInventory, saveInventory } from "../../services/inventoryApi";

export default function InventoryTable() {
  const nav = useNavigate();
  const data = getInventory();

  const remove = (id) => {
    if (!confirm("Delete item?")) return;
    saveInventory(data.filter((i) => i.id !== id));
    window.location.reload();
  };

  return (
    <div>
      <h2>Inventory Table</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Photo</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((i) => (
            <tr key={i.id}>
              <td>{i.inventory_name}</td>
              <td>{i.description}</td>
              <td>
                {i.photo && <img src={i.photo} width="50" />}
              </td>
              <td>
                <button onClick={() => nav(`/admin/details/${i.id}`)}>
                  View
                </button>
                <button onClick={() => nav(`/admin/edit/${i.id}`)}>
                  Edit
                </button>
                <button onClick={() => remove(i.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}