const KEY = "inventory";

export const getInventory = () =>
  JSON.parse(localStorage.getItem(KEY)) || [];

export const saveInventory = (data) =>
  localStorage.setItem(KEY, JSON.stringify(data));

export const getById = (id) =>
  getInventory().find((i) => i.id === Number(id));

export const addItem = (item) => {
  const data = getInventory();
  saveInventory([...data, item]);
};

export const updateItem = (id, updated) => {
  const data = getInventory().map((i) =>
    i.id === Number(id) ? { ...i, ...updated } : i
  );
  saveInventory(data);
};

export const deleteItem = (id) => {
  const data = getInventory().filter((i) => i.id !== Number(id));
  saveInventory(data);
};