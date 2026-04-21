import { toggleFavorite, isFavorite } from "../../hooks/useFavorites";
import { useState } from "react";
import InventoryQuickView from "./InventoryQuickView";

export default function InventoryCard({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <div onClick={() => setOpen(true)}>
        {item.photo && (
          <img src={item.photo} width="100%" />
        )}
        <h4>{item.inventory_name}</h4>
      </div>

      {/* 🔥 FAVORITES BUTTON */}
      <button onClick={() => toggleFavorite(item)}>
        {isFavorite(item.id) ? "❤️" : "🤍"}
      </button>

      {open && (
        <InventoryQuickView
          item={item}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}