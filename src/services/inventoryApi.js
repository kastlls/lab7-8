const KEY = "inventory_data";
const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

const fileToBase64 = (file) => new Promise((resolve, reject) => {
  if (!file) return resolve("");
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result);
  reader.onerror = error => reject(error);
});

export async function getInventory() {
  await delay();
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export async function getInventoryById(id) {
  await delay();
  const items = JSON.parse(localStorage.getItem(KEY) || "[]");
  return items.find(i => i.id === Number(id));
}

export async function createInventory(name, description, photoFile) {
  await delay();
  const items = JSON.parse(localStorage.getItem(KEY) || "[]");
  const photoBase64 = await fileToBase64(photoFile);
  
  const newItem = { id: Date.now(), inventory_name: name, description, photo: photoBase64 };
  items.push(newItem);
  localStorage.setItem(KEY, JSON.stringify(items));
  return newItem;
}

export async function updateInventoryText(id, name, description) {
  await delay();
  const items = JSON.parse(localStorage.getItem(KEY) || "[]");
  const index = items.findIndex(i => i.id === Number(id));
  if (index !== -1) {
    items[index].inventory_name = name;
    items[index].description = description;
    localStorage.setItem(KEY, JSON.stringify(items));
  }
  return items[index];
}

export async function updateInventoryPhoto(id, photoFile) {
  await delay();
  if (!photoFile) return;
  const items = JSON.parse(localStorage.getItem(KEY) || "[]");
  const index = items.findIndex(i => i.id === Number(id));
  if (index !== -1) {
    items[index].photo = await fileToBase64(photoFile);
    localStorage.setItem(KEY, JSON.stringify(items));
  }
}

export async function deleteInventory(id) {
  await delay();
  let items = JSON.parse(localStorage.getItem(KEY) || "[]");
  items = items.filter(i => i.id !== Number(id));
  localStorage.setItem(KEY, JSON.stringify(items));
}