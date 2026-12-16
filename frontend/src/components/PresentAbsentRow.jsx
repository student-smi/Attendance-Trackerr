// Ek student ki line: naam + Present / Absent button
function PresentAbsentRow({ label, status, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 bg-[#f8f9fa] hover:bg-gray-200 rounded p-2.5 mb-2">
      <span className="flex-1">{label}</span>
      <button
        type="button"
        className={`btn btn-sm ${status === "present" ? "btn-success" : "btn-secondary"}`}
        onClick={() => onChange("present")}
      >
        Present
      </button>
      <button
        type="button"
        className={`btn btn-sm ${status === "absent" ? "btn-danger" : "btn-secondary"}`}
        onClick={() => onChange("absent")}
      >
        Absent
      </button>
    </div>
  );
}

export default PresentAbsentRow;
