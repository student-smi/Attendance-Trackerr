import { useEffect, useState } from "react";
import Card from "./Card.jsx";
import StatusBadge from "./StatusBadge.jsx";
import { apiCall } from "../api/api.js";

function StudentView() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [classId, setClassId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [report, setReport] = useState(null);

  useEffect(() => {
    async function loadClasses() {
      const data = await apiCall("/api/class");
      if (data.status === 200) setClasses(data.result);
    }
    loadClasses();
  }, []);

  async function handleClassChange(id) {
    setClassId(id);
    setStudentId("");
    setReport(null);
    setStudents([]);
    if (!id) return;

    const data = await apiCall(`/api/student/${id}`);
    if (data.status === 200) setStudents(data.result);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!studentId) {
      alert("Please select a roll number");
      return;
    }

    const data = await apiCall(`/api/attendance/student/${studentId}`);
    if (data.status === 200) {
      setReport({
        student: students.find((s) => s._id === studentId),
        className: classes.find((c) => c._id === classId).name,
        ...data.result, // attendance, present, absent, total, percentage
      });
    } else {
      alert(data.message);
    }
  }

  // 75% se kam ho to laal, warna hara
  const isLow = report && Number(report.percentage) < 75;

  return (
    <Card title="Student Attendance View" subtitle="Apni class aur roll number chuno">
      {/* ---------- Search form ---------- */}
      <div className="section">
        {classes.length === 0 ? (
          <p className="empty">No classes available. Please ask admin to create classes first.</p>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <div>
              <label className="label">Your Class</label>
              <select className="input" value={classId} onChange={(e) => handleClassChange(e.target.value)}>
                <option value="">-- Select Class --</option>
                {classes.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Your Roll Number</label>
              <select
                className="input"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                disabled={!classId || students.length === 0}
              >
                <option value="">
                  {classId && students.length === 0 ? "No students in this class yet" : "-- Select Roll Number --"}
                </option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.rollNumber} - {s.name}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={!studentId}>View Attendance</button>
          </form>
        )}
      </div>

      {/* ---------- Report ---------- */}
      {report && (
        <div className="section">
          {/* Student info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary grid place-items-center text-lg font-bold">
              {report.student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{report.student.name}</h2>
              <p className="text-sm text-slate-500">
                Roll No. {report.student.rollNumber} · {report.className}
              </p>
            </div>
          </div>

          {/* Numbers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SummaryBox title="Present" value={report.present} color="text-success" />
            <SummaryBox title="Absent" value={report.absent} color="text-danger" />
            <SummaryBox title="Total Days" value={report.total} color="text-slate-900" />
            <SummaryBox title="Attendance" value={report.percentage + "%"} color={isLow ? "text-danger" : "text-success"} />
          </div>

          {/* Progress bar */}
          <div className="mt-5">
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${isLow ? "bg-danger" : "bg-success"}`}
                style={{ width: report.percentage + "%" }}
              />
            </div>
            {report.total > 0 && (
              <p className={`text-xs mt-2 ${isLow ? "text-danger" : "text-slate-500"}`}>
                {isLow ? "⚠ Attendance 75% se kam hai" : "✓ Attendance theek hai"}
              </p>
            )}
          </div>

          {/* Date wise list */}
          <h3 className="font-semibold text-slate-900 mt-8 mb-3">Date wise record</h3>
          {report.attendance.length === 0 ? (
            <p className="empty">No attendance records available.</p>
          ) : (
            <div className="table-wrap">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="th">Date</th>
                    <th className="th">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {report.attendance.map((a, index) => (
                    <tr key={index} className="hover:bg-slate-50">
                      <td className="td">{a.date}</td>
                      <td className="td"><StatusBadge status={a.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// Present / Absent / Total / % wala chhota box
function SummaryBox({ title, value, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}

export default StudentView;
