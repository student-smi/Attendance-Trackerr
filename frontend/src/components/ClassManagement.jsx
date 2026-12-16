import { useEffect, useState } from "react";
import Card from "./Card.jsx";
import Message from "./Message.jsx";
import { apiCall } from "../api/api.js";

function ClassManagement() {
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  // nayi class ka form
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // edit ka form
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    loadClasses();
  }, []);

  async function loadClasses() {
    const data = await apiCall("/api/class");
    if (data.status === 200) setClasses(data.result);
  }

  // backend ka message dikhao, 3 second baad hata do
  function showMessage(data) {
    setMessage({ text: data.message, type: data.status === 200 ? "success" : "error" });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  }

  async function handleCreate(e) {
    e.preventDefault();
    const data = await apiCall("/api/class", "POST", { name, description });
    showMessage(data);
    if (data.status === 200) {
      setName("");
      setDescription("");
      loadClasses();
    }
  }

  function startEdit(c) {
    setEditId(c._id);
    setEditName(c.name);
    setEditDescription(c.description || "");
  }

  async function handleSave(id) {
    const data = await apiCall(`/api/class/${id}`, "PUT", {
      name: editName,
      description: editDescription,
    });
    showMessage(data);
    if (data.status === 200) {
      setEditId(null);
      loadClasses();
    }
  }

  async function handleDelete(c) {
    let text = `Are you sure you want to delete "${c.name}"?`;
    if (c.studentCount > 0) {
      text += `\n\nThis will also delete ${c.studentCount} student(s) and their attendance.`;
    }
    if (!window.confirm(text)) return;

    const data = await apiCall(`/api/class/${c._id}`, "DELETE");
    showMessage(data);
    loadClasses();
  }

  return (
    <Card title="Class Management">
      <Message text={message.text} type={message.type} />

      {/* ---------- Create New Class ---------- */}
      <div className="section">
        <h3 className="section-title">Create New Class</h3>
        <form onSubmit={handleCreate}>
          <div className="mb-4">
            <label className="label">Class Name: *</label>
            <input
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Class 10A, BSc CS 2024"
            />
          </div>
          <div className="mb-4">
            <label className="label">Description (Optional):</label>
            <input
              type="text"
              className="input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Science Section, Morning Batch"
            />
          </div>
          <button type="submit" className="btn btn-success">Create Class</button>
        </form>
      </div>

      {/* ---------- All Classes ---------- */}
      <div className="section">
        <h3 className="section-title">All Classes ({classes.length})</h3>

        {classes.length === 0 ? (
          <p>No classes created yet.</p>
        ) : (
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            {classes.map((c) => (
              <div
                key={c._id}
                className="bg-white border border-gray-300 rounded-lg p-5 transition hover:shadow-lg hover:-translate-y-0.5"
              >
                {editId === c._id ? (
                  <div>
                    <div className="mb-2.5">
                      <label className="label">Class Name:</label>
                      <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    </div>
                    <div className="mb-2.5">
                      <label className="label">Description:</label>
                      <input className="input" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                    </div>
                    <div className="flex gap-2.5 mt-4">
                      <button className="btn btn-sm btn-success flex-1" onClick={() => handleSave(c._id)}>Save</button>
                      <button className="btn btn-sm btn-secondary flex-1" onClick={() => setEditId(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-bold text-navy mb-1">{c.name}</h4>
                    <span className="bg-primary text-white text-xs font-bold rounded-full px-2.5 py-0.5">
                      {c.studentCount} students
                    </span>
                    {c.description && <p className="text-gray-500 text-sm italic my-2.5">{c.description}</p>}
                    <div className="flex gap-2.5 mt-4">
                      <button className="btn btn-sm btn-primary flex-1" onClick={() => startEdit(c)} disabled={editId !== null}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-danger flex-1" onClick={() => handleDelete(c)} disabled={editId !== null}>
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

export default ClassManagement;
