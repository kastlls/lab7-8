import useFavorites from "../hooks/useFavorites";
import InventoryCard from "../components/gallery/InventoryCard";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  if (favorites.length === 0) return <div className="state">Немає улюблених товарів ❤️</div>;

  return (
    <div>
      <h2>Улюблені товари</h2>
      <div className="gallery">
        {favorites.map(item => (
          <InventoryCard key={item.id} item={item} onToggleFav={toggleFavorite} isFav={true} />
        ))}
      </div>
    </div>
  );
}