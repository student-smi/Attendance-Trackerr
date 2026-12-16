import { useState } from "react";
import PresentAbsentRow from "./PresentAbsentRow.jsx";
import { apiCall } from "../api/api.js";

function MarkAttendance({ classId, students, reload, showMessage }) {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState({}); // { studentId: "present" }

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
      setDate("");
      setStatus({});
      reload();
    }
  }

  return (
    <div className="section">
      <h3 className="section-title">Mark Attendance</h3>

      {students.length === 0 ? (
        <p>Please add students first.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="label">Select Date:</label>
            <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <h4 className="font-bold mb-2">Mark Students:</h4>
          {students.map((s) => (
            <PresentAbsentRow
              key={s._id}
              label={`${s.name} (${s.rollNumber})`}
              status={status[s._id]}
              onChange={(value) => setStatus({ ...status, [s._id]: value })}
            />
          ))}

          <button type="submit" className="btn btn-primary mt-4">Submit Attendance</button>
        </form>
      )}
    </div>
  );
}

export default MarkAttendance;
