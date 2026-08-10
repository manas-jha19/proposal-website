import "./CelebrationMessage.css";
import { useNavigate } from "react-router-dom";
const CelebrationMessage = () => {
  const navigate = useNavigate();
  return (
    <>
      <p className="celebration__message">
        And just like that, this little story became our forever story.
        <br />
        <span>
          Thank you for choosing me, loving me, and being a part of my life.
        </span>
      </p>

      <div className="celebration__ring">
        <div className="celebration__ring-glow" />
        <span>💍</span>
      </div>

      <div className="celebration__forever">
        <small>Here’s to us.</small>

        <p>
          Today, tomorrow,
          <br />
          and every day after.
          <b>♥</b>
        </p>
      </div>

      <button
        className="celebration__button"
        onClick={() => navigate("/welcome")}
      >
        <span>Relive Our Story</span>
        <b>♥</b>
      </button>

      <p className="celebration__footer">
        A little moment worth remembering forever ✨
      </p>
    </>
  );
};

export default CelebrationMessage;
