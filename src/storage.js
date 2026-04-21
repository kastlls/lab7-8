const KEY = "inventory";

export const getItems = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveItems = (items) => {
  localStorage.setItem(KEY, JSON.stringify(items));
};

export const getItemById = (id) => {
  return getItems().find((i) => i.id === Number(id));
};