import { useState } from "react";
import { getInventory } from "../services/inventoryApi";

export default function Gallery() {
  const items = getInventory();
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>Gallery</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: 10
      }}>
        {items.map((i) => (
          <div
            key={i.id}
            onClick={() => setSelected(i)}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              cursor: "pointer"
            }}
          >
            {i.photo && (
              <img src={i.photo} width="100%" />
            )}
            <p>{i.inventory_name}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#fff", padding: 20 }}
          >
            <h3>{selected.inventory_name}</h3>
            <p>{selected.description}</p>

            {selected.photo && (
              <img src={selected.photo} width="300" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}