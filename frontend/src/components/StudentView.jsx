import { useEffect, useState } from "react";
import Card from "./Card.jsx";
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

  return (
    <Card title="Student Attendance View">
      <div className="text-center">
        {classes.length === 0 ? (
          <p>No classes available. Please ask admin to create classes first.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="label">Select Your Class:</label>
              <select className="input" value={classId} onChange={(e) => handleClassChange(e.target.value)}>
                <option value="">-- Select Class --</option>
                {classes.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            {classId && (
              <div className="mb-4">
                <label className="label">Select Your Roll Number:</label>
                {students.length === 0 ? (
                  <p className="text-danger">No students in this class yet.</p>
                ) : (
                  <select className="input" value={studentId} onChange={(e) => setStudentId(e.target.value)}>
                    <option value="">-- Select Roll Number --</option>
                    {students.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.rollNumber} - {s.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {classId && students.length > 0 && (
              <button type="submit" className="btn btn-primary">View Attendance</button>
            )}
          </form>
        )}

        {/* ---------- Report ---------- */}
        {report && (
          <div className="bg-[#ecf0f1] rounded p-5 mt-5">
            <h3 className="text-xl font-bold text-navy mb-4">Attendance Record for {report.student.name}</h3>
            <p><strong>Roll Number:</strong> {report.student.rollNumber}</p>
            <p><strong>Class:</strong> {report.className}</p>

            <div className="flex flex-col sm:flex-row gap-2.5 mt-5">
              <SummaryBox title="Present" value={report.present} color="bg-[#d4edda] text-[#155724]" />
              <SummaryBox title="Absent" value={report.absent} color="bg-[#f8d7da] text-[#721c24]" />
              <SummaryBox title="Total Days" value={report.total} color="bg-[#d1ecf1] text-[#0c5460]" />
              <SummaryBox title="Attendance %" value={report.percentage + "%"} color="bg-[#fff3cd] text-[#856404]" />
            </div>

            {report.attendance.length === 0 ? (
              <p className="mt-5">No attendance records available.</p>
            ) : (
              <table className="w-full border-collapse mt-5">
                <thead>
                  <tr>
                    <th className="th">Date</th>
                    <th className="th">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {report.attendance.map((a, index) => (
                    <tr key={index} className="hover:bg-gray-100 text-left">
                      <td className="td">{a.date}</td>
                      <td className={`td font-bold ${a.status === "present" ? "text-success" : "text-danger"}`}>
                        {a.status.toUpperCase()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

// Present / Absent / Total / % wala chhota box
function SummaryBox({ title, value, color }) {
  return (
    <div className={`flex-1 rounded p-4 text-center ${color}`}>
      <h4 className="font-bold mb-2.5">{title}</h4>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default StudentView;
