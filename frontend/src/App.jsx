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
    <div className="min-h-screen">
      <Navbar page={page} openPage={openPage} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {page === "home" && <Home openPage={openPage} />}
        {page === "class" && <ClassManagement />}
        {page === "admin" && !isAdmin && (
          <AdminLogin onLogin={() => setIsAdmin(true)} onCancel={() => setPage("home")} />
        )}
        {page === "admin" && isAdmin && <AdminPanel />}
        {page === "student" && <StudentView />}
      </main>
    </div>
  );
}

export default App;
