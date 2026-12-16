// Ek student ki line: naam + Present / Absent toggle
function PresentAbsentRow({ label, status, onChange }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100 last:border-b-0">
      <span className="text-sm font-medium text-slate-800">{label}</span>

      <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-slate-50">
        <button
          type="button"
          onClick={() => onChange("present")}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            status === "present" ? "bg-success text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Present
        </button>
        <button
          type="button"
          onClick={() => onChange("absent")}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            status === "absent" ? "bg-danger text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Absent
        </button>
      </div>
    </div>
  );
}

export default PresentAbsentRow;
