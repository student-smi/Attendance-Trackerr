import { useState } from "react";
import { apiCall } from "../api/api.js";

// Add New Student + Students List (edit / delete)
function StudentSection({ classId, className, students, reload, showMessage }) {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRoll, setEditRoll] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    const data = await apiCall("/api/student", "POST", { name, rollNumber, classId });
    showMessage(data);
    if (data.status === 200) {
      setName("");
      setRollNumber("");
      reload();
    }
  }

  function startEdit(s) {
    setEditId(s._id);
    setEditName(s.name);
    setEditRoll(s.rollNumber);
  }

  async function handleSave() {
    const data = await apiCall(`/api/student/${editId}`, "PUT", {
      name: editName,
      rollNumber: editRoll,
      classId: classId,
    });
    showMessage(data);
    if (data.status === 200) {
      setEditId(null);
      reload();
    }
  }

  async function handleDelete(s) {
    if (!window.confirm(`Are you sure you want to delete ${s.name}?`)) return;
    const data = await apiCall(`/api/student/${s._id}`, "DELETE");
    showMessage(data);
    reload();
  }

  return (
    <div className="section">
      <h2 className="section-title">Students</h2>
      <p className="section-subtitle">{className} ke students add aur manage karo</p>

      {/* ---------- Add New Student (ek line me form) ---------- */}
      <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-[1fr_180px_auto] sm:items-end mb-6">
        <div>
          <label className="label">Student Name</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter student name" />
        </div>
        <div>
          <label className="label">Roll Number</label>
          <input className="input" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} placeholder="Enter roll number" />
        </div>
        <button type="submit" className="btn btn-primary">+ Add Student</button>
      </form>

      {/* ---------- Students List ---------- */}
      {students.length === 0 ? (
        <p className="empty">No students added yet in this class.</p>
      ) : (
        <div className="table-wrap">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="th w-16">#</th>
                <th className="th">Name</th>
                <th className="th">Roll No.</th>
                <th className="th text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, index) => (
                <tr key={s._id} className="hover:bg-slate-50">
                  <td className="td text-slate-400">{index + 1}</td>

                  {editId === s._id ? (
                    <>
                      <td className="td">
                        <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} />
                      </td>
                      <td className="td">
                        <input className="input" value={editRoll} onChange={(e) => setEditRoll(e.target.value)} />
                      </td>
                      <td className="td text-right whitespace-nowrap">
                        <button className="btn btn-sm btn-primary mr-1" onClick={handleSave}>Save</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditId(null)}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="td font-medium text-slate-900">{s.name}</td>
                      <td className="td text-slate-600">{s.rollNumber}</td>
                      <td className="td text-right whitespace-nowrap">
                        <button className="btn btn-sm btn-secondary mr-1" onClick={() => startEdit(s)} disabled={editId !== null}>
                          Edit
                        </button>
                        <button className="btn btn-sm btn-ghost-danger" onClick={() => handleDelete(s)} disabled={editId !== null}>
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentSection;
