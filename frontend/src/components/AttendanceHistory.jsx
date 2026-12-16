import { useState } from "react";
import PresentAbsentRow from "./PresentAbsentRow.jsx";
import StatusBadge from "./StatusBadge.jsx";
import { apiCall } from "../api/api.js";

function AttendanceHistory({ className, records, reload, showMessage }) {
  // kaunsa record edit ho raha hai, aur kya edit ho raha hai: "date" ya "attendance"
  const [editId, setEditId] = useState(null);
  const [editType, setEditType] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editStatus, setEditStatus] = useState({}); // { studentId: "present" }

  function startEditDate(record) {
    setEditId(record._id);
    setEditType("date");
    setEditDate(record.date);
  }

  function startEditAttendance(record) {
    const status = {};
    record.records.forEach((r) => {
      if (r.studentId) status[r.studentId._id] = r.status;
    });
    setEditId(record._id);
    setEditType("attendance");
    setEditStatus(status);
  }

  function cancelEdit() {
    setEditId(null);
    setEditType("");
  }

  async function saveDate() {
    const data = await apiCall(`/api/attendance/${editId}`, "PUT", { date: editDate });
    showMessage(data);
    if (data.status === 200) {
      cancelEdit();
      reload();
    }
  }

  async function saveAttendance() {
    const newRecords = Object.keys(editStatus).map((studentId) => ({
      studentId: studentId,
      status: editStatus[studentId],
    }));
    const data = await apiCall(`/api/attendance/${editId}`, "PUT", { records: newRecords });
    showMessage(data);
    if (data.status === 200) {
      cancelEdit();
      reload();
    }
  }

  async function handleDelete(record) {
    if (!window.confirm(`Are you sure you want to delete attendance record for ${record.date}?`)) return;
    const data = await apiCall(`/api/attendance/${record._id}`, "DELETE");
    showMessage(data);
    reload();
  }

  return (
    <div className="section">
      <h2 className="section-title">Attendance History</h2>
      <p className="section-subtitle">{className} ki pichli attendance</p>

      {records.length === 0 && <p className="empty">No attendance records yet for this class.</p>}

      <div className="space-y-4">
        {records.map((record) => {
          const isEditingDate = editId === record._id && editType === "date";
          const isEditingAttendance = editId === record._id && editType === "attendance";
          const present = record.records.filter((r) => r.status === "present").length;

          return (
            <div
              key={record._id}
              className={`rounded-xl border p-4 ${editId === record._id ? "border-primary ring-2 ring-primary/20" : "border-slate-200"}`}
            >
              {/* ---------- Upar: date + buttons ---------- */}
              {isEditingDate ? (
                <div className="flex flex-wrap items-center gap-2">
                  <input type="date" className="input w-auto!" value={editDate} onChange={(e) => setEditDate(e.target.value)} />
                  <button className="btn btn-sm btn-primary" onClick={saveDate}>Save Date</button>
                  <button className="btn btn-sm btn-secondary" onClick={cancelEdit}>Cancel</button>
                </div>
              ) : (
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">📅 {record.date}</h3>
                    <p className="text-sm text-slate-500">
                      {present} / {record.records.length} present
                    </p>
                  </div>
                  {editId === null && (
                    <div className="flex flex-wrap gap-1.5">
                      <button className="btn btn-sm btn-secondary" onClick={() => startEditDate(record)}>Edit Date</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => startEditAttendance(record)}>Edit Attendance</button>
                      <button className="btn btn-sm btn-ghost-danger" onClick={() => handleDelete(record)}>Delete</button>
                    </div>
                  )}
                </div>
              )}

              {/* ---------- Edit Attendance ---------- */}
              {isEditingAttendance && (
                <div className="mt-4">
                  <div className="rounded-lg border border-slate-200 px-4">
                    {record.records.map((r) =>
                      r.studentId ? (
                        <PresentAbsentRow
                          key={r._id}
                          label={`${r.studentId.name} (${r.studentId.rollNumber})`}
                          status={editStatus[r.studentId._id]}
                          onChange={(value) => setEditStatus({ ...editStatus, [r.studentId._id]: value })}
                        />
                      ) : null
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="btn btn-primary" onClick={saveAttendance}>Save Changes</button>
                    <button className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              )}

              {/* ---------- Normal table ---------- */}
              {!isEditingDate && !isEditingAttendance && (
                <div className="table-wrap mt-4">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="th">Student</th>
                        <th className="th">Roll No.</th>
                        <th className="th">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {record.records.map((r) => (
                        <tr key={r._id} className="hover:bg-slate-50">
                          <td className="td font-medium text-slate-900">{r.studentId ? r.studentId.name : "Unknown"}</td>
                          <td className="td text-slate-600">{r.studentId ? r.studentId.rollNumber : "-"}</td>
                          <td className="td"><StatusBadge status={r.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AttendanceHistory;
