function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`rounded-2xl bg-white p-6 shadow-card ${
        hover ? 'transition-shadow duration-200 hover:shadow-card-hover' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
