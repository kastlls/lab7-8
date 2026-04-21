import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Admin from "./pages/Admin";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import Details from "./pages/Details";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 15, display: "flex", gap: 15 }}>
        <Link to="/">Gallery</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/create">Create</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}