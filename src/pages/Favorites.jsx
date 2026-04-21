import { useState, useEffect } from "react";

const KEY = "fav";

export default function Favorites() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem(KEY)) || []);
  }, []);

  const remove = (id) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem(KEY, JSON.stringify(updated));
  };

  return (
    <div>
      <h2>Favorites</h2>

      {items.length === 0 && <p>No favorites</p>}

      {items.map((i) => (
        <div key={i.id}>
          <img src={i.photo} width="100" />
          <p>{i.inventory_name}</p>

          <button onClick={() => remove(i.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}