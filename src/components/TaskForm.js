import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [titulo, setTitulo] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!titulo.trim()) return;
    onAdd(titulo);
    setTitulo("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        style={{
          padding: "10px",
          width: "70%",
          marginRight: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <button
        style={{
          padding: "10px 20px",
          background: "blueviolet",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Adicionar
      </button>
    </form>
  );
}
