import "./stars.css";

const Stars = () => {
  const stars = Array.from({ length: 55 });
  return (
    <div className="stars">
      {stars.map((_, index) => (
        <span
          className={`star ${index % 10 === 0 ? "big" : ""}`}
          key={index}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 4 + 2}s`,
            height: `${Math.random() * 3 + 1}px`,
            width: `${Math.random() * 3 + 1}px`,
          }}
        ></span>
      ))}
    </div>
  );
};
export default Stars;
