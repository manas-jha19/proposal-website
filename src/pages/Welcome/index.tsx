import Stars from "../../components/effects/stars";
import "./Welcome.css";
const Welcome = () => {
  return (
    <section className="welcome">
      <div className="welcome__hearts">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <Stars />
      <div className="welcome__glow"></div>
      <div className="welcome__content">
        <p className="welcome__subtitle">Hi ❤️</p>
        <h1>
          I Made Something
          <br />
          Special For You 🩷
        </h1>
        <p className="welcome__text">
          Every click from here is a little piece of my heart.
        </p>
        <button className="welcome__btn">Begin Our Story ❤️</button>
      </div>
    </section>
  );
};

export default Welcome;
