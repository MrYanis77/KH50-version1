import React, { useEffect, useRef } from "react";

export default function Mur() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    el.innerHTML = "<div style='padding:40px;color:#fff'>Mur (Three.js ici)</div>";

    return () => {
      el.innerHTML = "";
    };
  }, []);

  return (
    <div className="page-mur" ref={mountRef}>
    </div>
  );
}
