import InventoryForm from "../components/inventory/InventoryForm";
import { addItem } from "../services/inventoryApi";
import { useNavigate } from "react-router-dom";

export default function Create() {
  const nav = useNavigate();

  const submit = (e, form) => {
    e.preventDefault();

    addItem({
      id: Date.now(),
      ...form,
    });

    nav("/admin");
  };

  return (
    <div>
      <h2>Create</h2>
      <InventoryForm onSubmit={submit} />
    </div>
  );
}