import { useState } from "react";
import PresentAbsentRow from "./PresentAbsentRow.jsx";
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
      <h3 className="section-title">Attendance History - {className}</h3>

      {records.length === 0 && <p>No attendance records yet for this class.</p>}

      {records.map((record) => {
        const isEditingDate = editId === record._id && editType === "date";
        const isEditingAttendance = editId === record._id && editType === "attendance";

        return (
          <div
            key={record._id}
            className={`mb-5 p-4 rounded bg-white border ${editId === record._id ? "border-2 border-primary" : "border-gray-300"}`}
          >
            {/* ---------- Upar: date + buttons ---------- */}
            {isEditingDate ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <label className="font-bold">Date:</label>
                <input type="date" className="input w-auto! py-1.5" value={editDate} onChange={(e) => setEditDate(e.target.value)} />
                <button className="btn btn-sm btn-success" onClick={saveDate}>Save Date</button>
                <button className="btn btn-sm btn-secondary" onClick={cancelEdit}>Cancel</button>
              </div>
            ) : (
              <div className="flex flex-wrap justify-between items-center gap-2 mb-2.5">
                <h4 className="font-bold">Date: {record.date}</h4>
                {editId === null && (
                  <div className="flex flex-wrap gap-1">
                    <button className="btn btn-sm btn-primary" onClick={() => startEditDate(record)}>Edit Date</button>
                    <button className="btn btn-sm btn-primary" onClick={() => startEditAttendance(record)}>Edit Attendance</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(record)}>Delete</button>
                  </div>
                )}
              </div>
            )}

            {/* ---------- Edit Attendance ---------- */}
            {isEditingAttendance && (
              <div>
                <h4 className="font-bold my-2">Edit Attendance:</h4>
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
                <div className="mt-4">
                  <button className="btn btn-success" onClick={saveAttendance}>Save Changes</button>
                  <button className="btn btn-secondary ml-2.5" onClick={cancelEdit}>Cancel</button>
                </div>
              </div>
            )}

            {/* ---------- Normal table ---------- */}
            {!isEditingDate && !isEditingAttendance && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="th">Student</th>
                      <th className="th">Roll Number</th>
                      <th className="th">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.records.map((r) => (
                      <tr key={r._id} className="hover:bg-gray-100">
                        <td className="td">{r.studentId ? r.studentId.name : "Unknown"}</td>
                        <td className="td">{r.studentId ? r.studentId.rollNumber : "-"}</td>
                        <td className={`td font-bold ${r.status === "present" ? "text-success" : "text-danger"}`}>
                          {r.status.toUpperCase()}
                        </td>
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
  );
}

export default AttendanceHistory;
