import React from "react";
import { useNavigate } from "react-router-dom";

export default function Accueil() {
  const navigate = useNavigate();

  const goToMur = () => {
    const body = document.body;
    body.classList.add("dissolve-out");

    setTimeout(() => {
      navigate("/mur");
    }, 600);
  };

  return (
    <div className="page-accueil">
      <h2>Bienvenue</h2>

      <button className="btn-access" onClick={goToMur}>
        Accès au mur
      </button>
    </div>
  );
}
