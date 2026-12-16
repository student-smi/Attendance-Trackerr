// Hara (success) ya laal (error) message box
function Message({ text, type }) {
  if (!text) return null;

  const color =
    type === "success"
      ? "bg-green-100 border-green-200 text-green-800"
      : "bg-red-100 border-red-200 text-red-800";

  return <div className={`border rounded p-2.5 mb-4 text-center ${color}`}>{text}</div>;
}

export default Message;
