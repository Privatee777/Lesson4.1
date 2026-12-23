import React, { useRef, useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Write Code", completed: true },
    { id: 2, text: "READ BOOK", completed: false },
  ]);
  const [text, setText] = useState("");
  const [todoToDelete, setTodoToDelete] = useState(null);

  const nextId = useRef(3);
  const inputRef = useRef(null);

  const handleAdd = () => {
    if (text.trim() === "") return;

    setTodos((prev) => [
      ...prev,
      {
        id: nextId.current,
        text: text.trim(),
        completed: false,
      },
    ]);

    nextId.current += 1;
    setText("");
    inputRef.current?.focus();
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleConfirmDelete = () => {
    if (!todoToDelete) return;
    setTodos((prev) => prev.filter((t) => t.id !== todoToDelete.id));
    setTodoToDelete(null);
  };

  const handleCancelDelete = () => {
    setTodoToDelete(null);
  };

  return (
    <div style={{ display: "flex", gap: "48px", padding: "24px", alignItems: "flex-start" }}>
      <div style={{ width: "380px" }}>
        <h1 style={{ color: "#2ea44f", marginTop: 0 }}>Todo List</h1>

        <div style={{ display: "flex", marginBottom: "12px" }}>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            style={{
              flex: 1,
              border: "4px solid black",
              padding: "10px",
              fontSize: "16px",
              color: "#2ea44f",
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              border: "4px solid #2ea44f",
              background: "white",
              color: "#2ea44f",
              padding: "0 18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            ADD
          </button>
        </div>

        <div style={{ border: "4px solid black", padding: "16px", minHeight: "360px" }}>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onRequestDelete={(item) => setTodoToDelete(item)}
            />
          ))}
        </div>
      </div>

      {todoToDelete && (
        <div
          style={{
            marginTop: "190px",
            border: "4px solid red",
            borderRadius: "40px",
            padding: "28px 36px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "red", fontWeight: "bold", marginTop: 0 }}>
            Are you sure to delete &quot;{todoToDelete.text}&quot; ?
          </p>

          <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
            <button
              onClick={handleConfirmDelete}
              style={{
                border: "3px solid red",
                borderRadius: "14px",
                background: "white",
                color: "red",
                padding: "8px 24px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              YES
            </button>

            <button
              onClick={handleCancelDelete}
              style={{
                border: "3px solid #2ea44f",
                borderRadius: "14px",
                background: "white",
                color: "#2ea44f",
                padding: "8px 24px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              NO
            </button>
          </div>
        </div>
      )}
    </div>
  );
}