import CelebrationMessage from "../CelebrationMessage/CelebrationMessage";
import "./CelebrationCard.css";
const CelebrationCard = () => {
  return (
    <section className="celebration__card">
      <div className="celebration-card__shine" />

      <div className="celebration-card__icon">🎉</div>

      <p className="celebration-card__eyebrow">
        You just made my heart the happiest
      </p>

      <h1 className="celebration-card__title">
        <span>You</span>
        <span>Said</span>

        <strong>
          YES!
          <i>♥</i>
        </strong>
      </h1>

      <div className="celebration-card__line">
        <span />
        <b>✦</b>
        <span />
      </div>
      <CelebrationMessage />
    </section>
  );
};
export default CelebrationCard;
