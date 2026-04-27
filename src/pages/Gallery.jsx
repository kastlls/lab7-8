import { useState } from "react";
import InventoryCard from "../components/gallery/InventoryCard";
import InventoryQuickView from "../components/gallery/InventoryQuickView";
import useFavorites from "../hooks/useFavorites";
import { useInventory } from "../store/InventoryContext"; // Використовуємо контекст!

export default function Gallery() {
  // Беремо інвентар та стан завантаження глобально з Context API
  const { items, loading } = useInventory(); 
  
  const [selectedItem, setSelectedItem] = useState(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  if (loading) return <div className="gallery"><div className="skeleton"/><div className="skeleton"/><div className="skeleton"/></div>;
  if (items.length === 0) return <div className="state">Інвентар порожній. Перейдіть в адмінку, щоб додати товари.</div>;

  return (
    <>
      <div className="gallery">
        {items.map(item => (
          <InventoryCard 
            key={item.id} 
            item={item} 
            onOpen={() => setSelectedItem(item)} 
            onToggleFav={toggleFavorite} 
            isFav={isFavorite(item.id)} 
          />
        ))}
      </div>
      <InventoryQuickView item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}