import { createContext, useContext, useState, useEffect } from "react";
import { getInventory } from "../services/inventoryApi";

// Створюємо контекст
const InventoryContext = createContext();

// Створюємо провайдер, який огорне наш додаток
export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Функція для завантаження даних
  const refreshInventory = async () => {
    setLoading(true);
    const data = await getInventory();
    setItems(data);
    setLoading(false);
  };

  // Завантажуємо інвентар при першому рендері
  useEffect(() => {
    refreshInventory();
  }, []);

  return (
    <InventoryContext.Provider value={{ items, loading, refreshInventory }}>
      {children}
    </InventoryContext.Provider>
  );
}

// Кастомний хук для зручного використання контексту
export const useInventory = () => useContext(InventoryContext);