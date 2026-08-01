import { FaHeart } from "react-icons/fa6";
import "./Splash.css";
const Splash = () => {
  return (
    <section className="splash">
      <div className="splash__logo">
        <FaHeart />
      </div>
      <div className="splash__content">
        <h1>Every Love Story</h1>
        <p> Some stories begin with hello... ours begins here ❤️</p>
      </div>
      <div className="splash__footer">
        <p>Made With ❤️</p>
      </div>
    </section>
  );
};

export default Splash;
