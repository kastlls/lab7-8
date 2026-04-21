import { useParams } from "react-router-dom";
import { getById } from "../services/inventoryApi";

export default function Details() {
  const { id } = useParams();
  const item = getById(id);

  if (!item) return <p>Not found</p>;

  return (
    <div>
      <h2>{item.inventory_name}</h2>
      <p>{item.description}</p>

      {item.photo && (
        <img src={item.photo} width="300" />
      )}
    </div>
  );
}