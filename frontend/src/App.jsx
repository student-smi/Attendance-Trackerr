import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import ClassManagement from "./components/ClassManagement.jsx";
import AdminLogin from "./components/AdminLogin.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import StudentView from "./components/StudentView.jsx";

function App() {
  const [page, setPage] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);

  function openPage(name) {
    // Admin Panel pe har baar password poocho
    if (name === "admin") setIsAdmin(false);
    setPage(name);
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#333]">
      <div className="max-w-4xl mx-auto p-4 sm:p-5">
        <Navbar openPage={openPage} />

        {page === "home" && <Home />}
        {page === "class" && <ClassManagement />}
        {page === "admin" && !isAdmin && (
          <AdminLogin onLogin={() => setIsAdmin(true)} onCancel={() => setPage("home")} />
        )}
        {page === "admin" && isAdmin && <AdminPanel />}
        {page === "student" && <StudentView />}
      </div>
    </div>
  );
}

export default App;
