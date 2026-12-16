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
    <Card title="Class Management" subtitle="Create and manage classes / sections">
      <Message text={message.text} type={message.type} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* ---------- Create New Class ---------- */}
        <div className="lg:col-span-1">
          <div className="section lg:sticky lg:top-24">
            <h2 className="section-title">Create New Class</h2>
            <p className="section-subtitle">Add a class or section</p>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="label">Class Name *</label>
                <input
                  type="text"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Class 10A, BSc CS 2024"
                />
              </div>
              <div>
                <label className="label">Description (Optional)</label>
                <input
                  type="text"
                  className="input"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Science Section, Morning Batch"
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">+ Create Class</button>
            </form>
          </div>
        </div>

        {/* ---------- All Classes ---------- */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">All Classes</h2>
            <span className="badge bg-slate-100 text-slate-600">{classes.length} total</span>
          </div>

          {classes.length === 0 ? (
            <p className="empty">No classes created yet. Create your first class.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {classes.map((c) => (
                <div key={c._id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm transition hover:shadow-md">
                  {editId === c._id ? (
                    <div className="space-y-3">
                      <div>
                        <label className="label">Class Name</label>
                        <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} />
                      </div>
                      <div>
                        <label className="label">Description</label>
                        <input className="input" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                      </div>
                      <div className="flex gap-2 pt-1">
                        <button className="btn btn-sm btn-primary flex-1" onClick={() => handleSave(c._id)}>Save</button>
                        <button className="btn btn-sm btn-secondary flex-1" onClick={() => setEditId(null)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-slate-900">{c.name}</h3>
                        <span className="badge bg-primary/10 text-primary shrink-0">{c.studentCount} students</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-1 min-h-5">{c.description}</p>
                      <div className="flex gap-2 mt-4">
                        <button className="btn btn-sm btn-secondary flex-1" onClick={() => startEdit(c)} disabled={editId !== null}>
                          Edit
                        </button>
                        <button className="btn btn-sm btn-ghost-danger flex-1" onClick={() => handleDelete(c)} disabled={editId !== null}>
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
      </div>
    </Card>
  );
}

export default ClassManagement;
