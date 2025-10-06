import React from "react";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 30px",
        backgroundColor: "#f8f9fa",
        borderBottom: "1px solid #ddd",
      }}
    >
      <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#007bff" }}>
        MiTienda
      </div>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "20px",
          margin: 0,
          padding: 0,
        }}
      >
        <li><a href="#" style={{ textDecoration: "none", color: "#333" }}>Inicio</a></li>
        <li><a href="#" style={{ textDecoration: "none", color: "#333" }}>Productos</a></li>
        <li><a href="#" style={{ textDecoration: "none", color: "#333" }}>Contacto</a></li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
