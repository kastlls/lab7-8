import {
  getInventory,
  deleteItem,
} from "../services/inventoryApi";
import { Link } from "react-router-dom";

export default function Admin() {
  const items = getInventory();

  return (
    <div>
      <h2>Admin Panel</h2>

      <Link to="/create">+ Create</Link>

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
          {items.length === 0 && (
            <tr>
              <td colSpan="4">No data</td>
            </tr>
          )}

          {items.map((i) => (
            <tr key={i.id}>
              <td>{i.inventory_name}</td>
              <td>{i.description}</td>
              <td>
                {i.photo && (
                  <img src={i.photo} width="50" />
                )}
              </td>
              <td>
                <Link to={`/details/${i.id}`}>View</Link>{" "}
                <Link to={`/edit/${i.id}`}>Edit</Link>{" "}
                <button onClick={() => deleteItem(i.id)}>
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