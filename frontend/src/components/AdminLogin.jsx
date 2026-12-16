import { useState } from "react";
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
    <div className="max-w-sm mx-auto mt-8">
      <div className="section text-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 text-2xl grid place-items-center mx-auto mb-4">🔒</div>
        <h1 className="text-xl font-bold text-slate-900">Admin Login</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">Enter password to manage students and attendance</p>

        <form onSubmit={handleSubmit} className="text-left">
          <label className="label">Admin Password</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoFocus
          />

          {error && <p className="text-sm text-danger mt-2">{error}</p>}

          <button type="submit" className="btn btn-primary w-full mt-5">Login</button>
          <button type="button" className="btn btn-secondary w-full mt-2" onClick={onCancel}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
