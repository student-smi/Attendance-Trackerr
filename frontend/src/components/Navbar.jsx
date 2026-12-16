function Navbar({ openPage }) {
  return (
    <div className="bg-navy rounded p-4 mb-5">
      <h1 className="text-white text-2xl text-center mb-4">Student Attendance Tracker</h1>
      <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 justify-center">
        <button className="btn btn-primary" onClick={() => openPage("home")}>Home</button>
        <button className="btn btn-success" onClick={() => openPage("admin")}>Admin Panel</button>
        <button className="btn btn-primary" onClick={() => openPage("class")}>Class Management</button>
        <button className="btn btn-primary" onClick={() => openPage("student")}>Student View</button>
      </div>
    </div>
  );
}

export default Navbar;
