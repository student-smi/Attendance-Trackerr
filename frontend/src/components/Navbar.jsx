// Upar wali patti: logo + menu. Jo page khula hai uska tab highlight hota hai.
const tabs = [
  { key: "home", label: "Home" },
  { key: "class", label: "Classes" },
  { key: "admin", label: "Admin Panel" },
  { key: "student", label: "Student View" },
];

function Navbar({ page, openPage }) {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button onClick={() => openPage("home")} className="flex items-center gap-2.5 cursor-pointer shrink-0">
          <span className="w-9 h-9 rounded-lg bg-primary text-white grid place-items-center font-bold">A</span>
          <span className="font-semibold text-slate-900 hidden sm:block">Attendance Tracker</span>
        </button>

        {/* Menu */}
        <nav className="flex gap-1 overflow-x-auto min-w-0">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => openPage(tab.key)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer ${
                page === tab.key
                  ? "bg-primary/10 text-primary"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
