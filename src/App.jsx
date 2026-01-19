import { useEffect, useState } from "react";
import "./Todos.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [alert, setAlert] = useState(null);

  const API_URL = "http://localhost:8000/todos";

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  const fetchTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async (e) => {
    e.preventDefault();

    if (!title) return showAlert("warning", "Isi dulu ya!");

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    showAlert("success", "Todo berhasil ditambahkan!");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    showAlert("warning", "Menghapus...");

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));

    showAlert("success", "Todo berhasil dihapus!");
  };


  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Todo App</h1>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          <span className="alert-icon">
            {alert.type === "success" }
            {alert.type === "warning" }
            {alert.type === "error" }
          </span>
          <span>{alert.message}</span>
        </div>
      )}

      <form className="todo-form" onSubmit={addTodo}>
        <input
          className="todo-input"
          type="text"
          placeholder="Tambah todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="add-btn">Tambah</button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span className="todo-text">{todo.title}</span>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
