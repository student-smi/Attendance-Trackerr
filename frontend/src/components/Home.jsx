import Card from "./Card.jsx";

function Home() {
  return (
    <Card title="Welcome to Attendance Tracker">
      <p className="mb-3">Select a module:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Class Management:</strong> Create and manage classes/sections</li>
        <li><strong>Admin Panel:</strong> Add students and mark attendance</li>
        <li><strong>Student View:</strong> Check your attendance records</li>
      </ul>
    </Card>
  );
}

export default Home;
