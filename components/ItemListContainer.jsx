import React from "react";

const ItemListContainer = ({ greeting }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{greeting}</h2>
    </div>
  );
};

export default ItemListContainer;
