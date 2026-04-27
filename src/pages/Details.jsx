import { useEffect, useState } from "react";
import { getInventoryById } from "../services/inventoryApi";
import { useParams } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    setItem(getInventoryById(id));
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div className="page">
      <h1>{item.inventory_name}</h1>

      <p>{item.description}</p>

      {item.photo && (
        <img className="big-image" src={item.photo} />
      )}
    </div>
  );
}