import { useParams, useNavigate } from "react-router-dom";
import InventoryForm from "../components/inventory/InventoryForm";
import { getById, updateItem } from "../services/inventoryApi";

export default function Edit() {
  const { id } = useParams();
  const nav = useNavigate();

  const item = getById(id);

  const submit = (e, form) => {
    e.preventDefault();
    updateItem(id, form);
    nav("/admin");
  };

  return (
    <div>
      <h2>Edit</h2>
      <InventoryForm onSubmit={submit} defaultData={item} />
    </div>
  );
}