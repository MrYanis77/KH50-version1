import Navbar from "./components/navbar.jsx";
import Accueil from "./pages/accueil.jsx";
import Mur from "./pages/mur.jsx";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <>
      <Navbar />   {/* Toujours visible */}
      
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/mur" element={<Mur />} />
      </Routes>
    </>
  );
}
