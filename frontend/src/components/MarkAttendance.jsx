import { useState } from "react";
import PresentAbsentRow from "./PresentAbsentRow.jsx";
import { apiCall } from "../api/api.js";

function MarkAttendance({ classId, students, reload, showMessage }) {
  const today = new Date().toISOString().slice(0, 10); // "2026-12-16"

  const [date, setDate] = useState(today);
  const [status, setStatus] = useState({}); // { studentId: "present" }

  // sabko ek saath present / absent karo
  function markAll(value) {
    const all = {};
    students.forEach((s) => (all[s._id] = value));
    setStatus(all);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // jisko mark nahi kiya woh "absent" maana jayega
    const records = students.map((s) => ({
      studentId: s._id,
      status: status[s._id] || "absent",
    }));

    const data = await apiCall("/api/attendance", "POST", { date, classId, records });
    showMessage(data);
    if (data.status === 200) {
      setStatus({});
      reload();
    }
  }

  const presentCount = students.filter((s) => status[s._id] === "present").length;

  return (
    <div className="section">
      <h2 className="section-title">Mark Attendance</h2>
      <p className="section-subtitle">Date chuno aur har student ko mark karo. Jo mark nahi hoga woh Absent maana jayega.</p>

      {students.length === 0 ? (
        <p className="empty">Please add students first.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row sm:items-end gap-3 mb-4">
            <div className="sm:w-56">
              <label className="label">Date</label>
              <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="flex gap-2 sm:ml-auto">
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => markAll("present")}>All Present</button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => markAll("absent")}>All Absent</button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 px-4">
            {students.map((s) => (
              <PresentAbsentRow
                key={s._id}
                label={`${s.name} (${s.rollNumber})`}
                status={status[s._id]}
                onChange={(value) => setStatus({ ...status, [s._id]: value })}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-success">{presentCount}</span> of {students.length} present
            </p>
            <button type="submit" className="btn btn-primary">Submit Attendance</button>
          </div>
        </form>
      )}
    </div>
  );
}

export default MarkAttendance;
