import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";
import celebratiomMusic from "../../assets/music/celebration.mp3";
import CelebrationCard from "../../components/Celebration/CelebrationCard/CelebrationCard";
import CelebrationEffect from "../../components/Celebration/CelebrationEffect/CelebrationEffect";

import "./Celebration.css";

const Celebration = () => {
  return (
    <main className="celebration">
      <BackgroundMusic src={celebratiomMusic} loop volume={0.5} />
      <CelebrationEffect />
      <CelebrationCard />
    </main>
  );
};

export default Celebration;
