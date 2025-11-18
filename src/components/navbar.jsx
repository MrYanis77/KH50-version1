import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar-title">Projet KH50</h1>

      <nav className="navbar-links">
        <a href="#temoignages">Recueil de témoignages</a>
        <a href="#ressources">Bibliothèque de ressources</a>
        <button className="btn-soutenir" onClick={() => window.location.href = "#soutenir"}>
          Nous soutenir
        </button>
      </nav>
    </header>
  );
}
