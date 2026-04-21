import { useState, useEffect } from "react";

export default function InventoryForm({ onSubmit, defaultData }) {
  const [form, setForm] = useState({
    inventory_name: "",
    description: "",
    photo: "",
  });

  useEffect(() => {
    if (defaultData) setForm(defaultData);
  }, [defaultData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({ ...prev, photo: reader.result }));
    };

    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={(e) => onSubmit(e, form)}>
      <input
        name="inventory_name"
        value={form.inventory_name}
        onChange={handleChange}
        placeholder="Name"
        required
      />

      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <input type="file" onChange={handlePhoto} />

      {form.photo && (
        <img src={form.photo} width="100" alt="preview" />
      )}

      <button type="submit">Save</button>
    </form>
  );
}