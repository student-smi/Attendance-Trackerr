// Home page: upar welcome, neeche 3 module cards (click karke khulte hain)
const modules = [
  {
    key: "class",
    icon: "🏫",
    title: "Class Management",
    text: "Create and manage classes / sections.",
  },
  {
    key: "admin",
    icon: "🛡️",
    title: "Admin Panel",
    text: "Add students and mark daily attendance.",
  },
  {
    key: "student",
    icon: "🎓",
    title: "Student View",
    text: "Check your attendance record and percentage.",
  },
];

function Home({ openPage }) {
  return (
    <div>
      {/* Welcome */}
      <div className="rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-white p-8 sm:p-10 mb-8 shadow-lg">
        <p className="text-indigo-100 text-sm font-medium mb-2">Student Attendance Tracker</p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Welcome to Attendance Tracker</h1>
        <p className="text-indigo-100 max-w-xl">
          Classes banao, students add karo, roz ki attendance lagao, aur har student apna record dekhe.
        </p>
        <button onClick={() => openPage("admin")} className="btn bg-white text-primary hover:bg-indigo-50 mt-6">
          Mark Attendance →
        </button>
      </div>

      {/* Modules */}
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Select a module</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {modules.map((m) => (
          <button
            key={m.key}
            onClick={() => openPage(m.key)}
            className="group flex flex-col items-start text-left bg-white border border-slate-200 rounded-xl p-5 shadow-sm transition hover:shadow-md hover:-translate-y-0.5 hover:border-primary/40 cursor-pointer"
          >
            <span className="w-11 h-11 rounded-lg bg-primary/10 grid place-items-center text-2xl">{m.icon}</span>
            <h3 className="font-semibold text-slate-900 mt-4 group-hover:text-primary">{m.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{m.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
