import React from "react";

export default function TodoItem({ todo, onToggle, onRequestDelete }) {
  return (
    <div
      onDoubleClick={() => onToggle(todo.id)}
      style={{
        border: "3px solid #c6c2e8",
        borderRadius: "24px",
        padding: "10px 16px",
        marginBottom: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        userSelect: "none",
      }}
    >
      <button
        onClick={() => onToggle(todo.id)}
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "50%",
          border: todo.completed ? "3px solid #2ea44f" : "2px solid #999",
          background: "transparent",
          color: "#2ea44f",
          fontSize: "20px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {todo.completed ? "✓" : ""}
      </button>

      <span
        style={{
          flex: 1,
          color: "#2ea44f",
          fontSize: "20px",
          fontWeight: todo.completed ? "500" : "700",
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onRequestDelete(todo)}
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "50%",
          border: "3px solid red",
          background: "transparent",
          color: "black",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        ✕
      </button>
    </div>
  );
}