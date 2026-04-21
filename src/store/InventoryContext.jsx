import { createContext, useContext, useState } from "react";

const InventoryContext = createContext();

export const useInventory = () => useContext(InventoryContext);

export default function InventoryProvider({ children }) {
  const [inventory, setInventory] = useState([]);

  return (
    <InventoryContext.Provider value={{ inventory, setInventory }}>
      {children}
    </InventoryContext.Provider>
  );
}