import { getInventory } from "../../services/inventoryApi";
import InventoryCard from "./InventoryCard";

export default function InventoryGallery() {
  const data = getInventory();

  return (
    <div className="grid">
      {data.map((item) => (
        <InventoryCard key={item.id} item={item} />
      ))}
    </div>
  );
}