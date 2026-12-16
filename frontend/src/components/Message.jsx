// Neeche right kone me aane wala message (toast).
// Page kahin bhi scroll ho, message hamesha dikhega.
function Message({ text, type }) {
  if (!text) return null;

  const color =
    type === "success"
      ? "bg-emerald-600 text-white"
      : "bg-rose-600 text-white";

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-20">
      <div className={`rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${color}`}>
        {type === "success" ? "✓ " : "⚠ "}
        {text}
      </div>
    </div>
  );
}

export default Message;
