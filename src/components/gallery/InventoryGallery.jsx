import { useEffect, useState } from "react";
import { getInventory } from "../../services/inventoryApi";
import InventoryCard from "./InventoryCard";
import InventoryQuickView from "./InventoryQuickView";

export default function InventoryGallery() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setItems(getInventory());
    setLoading(false);
  }, []);

  if (loading) return <div className="state">Loading...</div>;
  if (!items.length) return <div className="state">Empty</div>;

  return (
    <>
      <div className="gallery">
        {items.map(i => (
          <InventoryCard key={i.id} item={i} onOpen={setSelected} />
        ))}
      </div>

      {selected && (
        <InventoryQuickView
          item={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}