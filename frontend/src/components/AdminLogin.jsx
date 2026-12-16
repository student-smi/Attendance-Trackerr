import { useState } from "react";
import Card from "./Card.jsx";
import Message from "./Message.jsx";
import { apiCall } from "../api/api.js";

function AdminLogin({ onLogin, onCancel }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const data = await apiCall("/api/admin/login", "POST", { password: password });

    if (data.status === 200) {
      onLogin();
    } else {
      setError(data.message);
      setPassword("");
    }
  }

  return (
    <Card title="Admin Login">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="label">Enter Admin Password:</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoFocus
          />
        </div>
        <Message text={error} type="error" />
        <button type="submit" className="btn btn-success">Login</button>
        <button type="button" className="btn btn-secondary ml-2.5" onClick={onCancel}>Cancel</button>
      </form>
    </Card>
  );
}

export default AdminLogin;
