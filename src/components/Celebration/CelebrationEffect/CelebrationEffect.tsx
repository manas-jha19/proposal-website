import "./CelebrationEffect.css";
import Aurora from "../../../assets/images/backgrounds/Aurora/Aurora";
import { fireworks } from "../../../data/celebration";

const CelebrationEffect = () => {
  return (
    <>
      <div className="celebration__aurora">
        <Aurora />
      </div>

      {/* Dark romantic overlay */}
      <div className="celebration__overlay" />

      <div className="celebration__fireworks">
        {fireworks.map((firework, index) => (
          <div
            key={index}
            className="firework"
            style={
              {
                left: firework.left,
                top: firework.top,
                "--firework-color": firework.color,
                "--firework-delay": firework.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Stars */}
      <div className="celebration__stars">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>

      {/* Floating Hearts */}
      <div className="celebration__hearts">
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
        <span>♥</span>
      </div>
    </>
  );
};

export default CelebrationEffect;
