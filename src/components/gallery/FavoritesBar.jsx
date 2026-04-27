import { Link } from "react-router-dom";

export default function FavoritesBar() {
  return (
    <div style={{ marginBottom: "20px" }}>
      <Link className="btn" to="/favorites">
        Go to Favorites ❤️
      </Link>
    </div>
  );
}