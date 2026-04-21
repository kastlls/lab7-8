export default function InventoryDetails({ item }) {
  if (!item) return null;

  return (
    <div>
      <h2>{item.inventory_name}</h2>
      <p>{item.description}</p>
      {item.photo && <img src={item.photo} width="300" />}
    </div>
  );
}