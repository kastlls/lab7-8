import { getFavorites } from "../../hooks/useFavorites";

export default function FavoritesBar() {
  const fav = getFavorites();

  return (
    <div>
      <h3>Favorites ❤️</h3>
      {fav.map((i) => (
        <div key={i.id}>{i.inventory_name}</div>
      ))}
    </div>
  );
}