import { useNavigate } from "react-router-dom";
import SoftAurora from "../../components/SoftAurora/SoftAurora";
import { motion } from "framer-motion";
import "./Welcome.css";
import CanvasStars from "../../components/effects/CanvasStars/CanvasStars";
import welcomeMusic from "../../assets/music/welcome.mp3";
import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";
const Welcome = () => {
  const navigate = useNavigate();
  return (
    <section className="welcome">
      {/* <Aurora /> */}
      <BackgroundMusic src={welcomeMusic} volume={0.5} loop />
      <SoftAurora
        speed={0.35}
        scale={1.25}
        brightness={0.7}
        color1="#ff80bf"
        color2="#8b5cf6"
        noiseFrequency={1.6}
        noiseAmplitude={0.8}
        bandHeight={0.68}
        bandSpread={0.65}
        octaveDecay={0.55}
        layerOffset={0.7}
        colorSpeed={0.18}
        enableMouseInteraction={false}
      />
      {/* <Stars /> */}
      <CanvasStars />
      <div className="welcome__glow"></div>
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

      <motion.div
        className="welcome__content"
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >
        <p className="welcome__subtitle">Hi ❤️</p>
        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
          }}
        >
          I Made
          <br />
          Something
          <br />
          Special For You
          <span className="welcome__heart"> 🩷</span>
        </motion.h1>
        <p className="welcome__text">
          Every click from here is a little piece of my heart.
        </p>
        <motion.button
          className="welcome__btn"
          whileHover={{
            scale: 1.05,
            y: -5,
          }}
          whileTap={{
            scale: 0.96,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 18,
          }}
          onClick={() => navigate("/timeline")}
        >
          Begin Our Story ❤️
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Welcome;
