// Har page ka heading (title + chhoti line) aur uske neeche content
function Card({ title, subtitle, children }) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export default Card;
