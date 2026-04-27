import { useState } from "react";

export default function InventoryForm({ onSubmit }) {
  const [form, setForm] = useState({
    inventory_name: "",
    description: "",
    photo: ""
  });

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = () =>
      setForm(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.inventory_name.trim()) return alert("Name required");

    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="form">
      <input
        placeholder="Name"
        value={form.inventory_name}
        onChange={e =>
          setForm({ ...form, inventory_name: e.target.value })
        }
        required
      />

      <textarea
        placeholder="Description"
        onChange={e =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input type="file" onChange={e => handleFile(e.target.files[0])} />

      {form.photo && <img src={form.photo} className="preview" />}

      <button type="submit">Save</button>
    </form>
  );
}