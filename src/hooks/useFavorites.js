const KEY = "favorites";

export const getFavorites = () =>
  JSON.parse(localStorage.getItem(KEY)) || [];

export const toggleFavorite = (item) => {
  const fav = getFavorites();

  const exists = fav.find((i) => i.id === item.id);

  const updated = exists
    ? fav.filter((i) => i.id !== item.id)
    : [...fav, item];

  localStorage.setItem(KEY, JSON.stringify(updated));
};

export const isFavorite = (id) =>
  getFavorites().some((i) => i.id === id);