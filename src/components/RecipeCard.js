import React from "react";

function RecipeCard({ title, image, id, onClick }) {
  return (
    <div
      onClick={() => onClick(id)}
      style={{
        cursor: "pointer",
        border: "1px solid #ccc",
        padding: "1rem",
        margin: "1rem",
        borderRadius: "8px",
        width: "200px",
        textAlign: "center"
      }}
    >
      <img src={image} alt={title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{title}</h3>
    </div>
  );
}

export default RecipeCard;
