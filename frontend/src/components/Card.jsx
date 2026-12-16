// White box jisme har page ka content aata hai
function Card({ title, children }) {
  return (
    <div className="bg-white rounded shadow p-5">
      <h2 className="text-2xl font-bold text-navy mb-5">{title}</h2>
      {children}
    </div>
  );
}

export default Card;
