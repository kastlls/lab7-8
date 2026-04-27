import { Routes, Route, Link } from "react-router-dom";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";
import Admin from "./pages/Admin";
import Create from "./pages/Create";
import Edit from "./pages/Edit";

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/">📦 Галерея (Лаб 8)</Link>
          <Link to="/favorites">❤️ Улюблені</Link>
        </div>
        <div className="nav-links">
          <Link to="/admin" className="admin-link">⚙️ Адмін-панель (Лаб 7)</Link>
        </div>
      </nav>

      <div className="page">
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Gallery />} />
          <Route path="/favorites" element={<Favorites />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/create" element={<Create />} />
          <Route path="/admin/edit/:id" element={<Edit />} />
        </Routes>
      </div>
    </div>
  );
}