import { useEffect, useState } from "react";
import Card from "./Card.jsx";
import Message from "./Message.jsx";
import StudentSection from "./StudentSection.jsx";
import MarkAttendance from "./MarkAttendance.jsx";
import AttendanceHistory from "./AttendanceHistory.jsx";
import { apiCall } from "../api/api.js";

function AdminPanel() {
  const [classes, setClasses] = useState([]);
  const [classId, setClassId] = useState("");
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  // shuru me classes lao, aur pehli class select kar do
  useEffect(() => {
    async function loadClasses() {
      const data = await apiCall("/api/class");
      if (data.status === 200) {
        setClasses(data.result);
        if (data.result.length > 0) setClassId(data.result[0]._id);
      }
    }
    loadClasses();
  }, []);

  // class badle to us class ke students aur attendance lao
  useEffect(() => {
    if (classId) loadData();
  }, [classId]);

  async function loadData() {
    const studentData = await apiCall(`/api/student/${classId}`);
    if (studentData.status === 200) setStudents(studentData.result);

    const attendanceData = await apiCall(`/api/attendance/${classId}`);
    if (attendanceData.status === 200) setRecords(attendanceData.result);
  }

  // backend ka message dikhao, 3 second baad hata do
  function showMessage(data) {
    setMessage({ text: data.message, type: data.status === 200 ? "success" : "error" });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  }

  const selected = classes.find((c) => c._id === classId);
  const className = selected ? selected.name : "";

  return (
    <Card title="Admin Panel" subtitle="Manage students and attendance">
      <Message text={message.text} type={message.type} />

      {/* ---------- Select Class ---------- */}
      <div className="section flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="sm:flex-1">
          <h2 className="section-title">Current Class</h2>
          <p className="text-sm text-slate-500">Sab kaam isi class ke liye hoga</p>
        </div>
        {classes.length === 0 ? (
          <p className="text-sm text-danger">No classes available. Please create a class first in Classes.</p>
        ) : (
          <select className="input sm:w-64" value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">-- Select Class --</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        )}
      </div>

      {classId ? (
        <>
          {/* Chhote numbers */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <p className="text-sm text-slate-500">Students</p>
              <p className="text-2xl font-bold text-slate-900">{students.length}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <p className="text-sm text-slate-500">Days Recorded</p>
              <p className="text-2xl font-bold text-slate-900">{records.length}</p>
            </div>
          </div>

          <StudentSection
            classId={classId}
            className={className}
            students={students}
            reload={loadData}
            showMessage={showMessage}
          />
          <MarkAttendance
            classId={classId}
            students={students}
            reload={loadData}
            showMessage={showMessage}
          />
          <AttendanceHistory
            className={className}
            records={records}
            reload={loadData}
            showMessage={showMessage}
          />
        </>
      ) : (
        classes.length > 0 && <p className="empty">Please select a class first.</p>
      )}
    </Card>
  );
}

export default AdminPanel;
