import { FaHeart } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import "./Splash.css";
const Splash = () => {
  const navigate = useNavigate();
  return (
    <section className="splash">
      <div className="splash__logo">
        <FaHeart />
      </div>
      <div className="splash__content">
        <h1>Every Love Story</h1>
        <p> Some stories begin with hello... ours begins here ❤️</p>
      </div>
      <button className="splash-button" onClick={() => navigate("/welcome")}>
        Begin Our Story ❤️
      </button>
      <div className="splash__footer">
        <p>Made With ❤️</p>
      </div>
    </section>
  );
};

export default Splash;
