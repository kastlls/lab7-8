import { useState } from "react";
import { createInventory } from "../services/inventoryApi";
import { useNavigate } from "react-router-dom";

export default function AdminInventoryCreate() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await createInventory(name, description, file);
    nav("/admin");
  };

  return (
    <div className="form-container">
      <h2>Створити інвентар</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Назва *</label>
          <input required value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Опис</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Фото (Опціонально)</label>
          <input type="file" onChange={e => setFile(e.target.files[0])} />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Збереження..." : "Створити"}
        </button>
      </form>
    </div>
  );
}