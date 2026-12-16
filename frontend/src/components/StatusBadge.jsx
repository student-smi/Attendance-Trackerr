// "PRESENT" (hara) ya "ABSENT" (laal) wala chhota badge
function StatusBadge({ status }) {
  if (status === "present") {
    return <span className="badge badge-present">● Present</span>;
  }
  return <span className="badge badge-absent">● Absent</span>;
}

export default StatusBadge;
