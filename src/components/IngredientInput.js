import React, { useState } from "react";

function IngredientInput({ onSearch }) {
  const [ingredient, setIngredient] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ingredient) return;
    onSearch(ingredient);
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", margin: "1rem" }}>
      <input
        type="text"
        placeholder="Enter ingredient (e.g., chicken)"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        style={{ padding: "0.5rem", width: "250px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button type="submit" style={{ marginLeft: "0.5rem", padding: "0.5rem 1rem" }}>Search</button>
    </form>
  );
}

export default IngredientInput;
