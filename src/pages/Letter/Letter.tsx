import "./Letter.css";
import LetterHeader from "../../components/Letter/LetterHeader/LetterHeader";
import { letterData } from "../../data/Letter";
import LetterPaper from "../../components/Letter/LetterPaper/LetterPaper";
import LetterContent from "../../components/Letter/LetterContent/LetterContent";
import Signature from "../../components/Letter/Signature/Signature";
import NextSection from "../../components/ui/NextSection/NextSection";
import letterMusic from "../../assets/music/letter.mp3";
import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";
import { useNavigate } from "react-router-dom";
const Letter = () => {
  const navigate = useNavigate();
  return (
    <section className="letter">
      <BackgroundMusic src={letterMusic} volume={0.5} loop />
      <LetterHeader
        title={letterData.title}
        subTitle="Every word written here comes straight from the heart."
      />
      <LetterPaper>
        <LetterContent
          greeting={letterData.greeting}
          paragraphs={letterData.paragraphs}
        />
        <Signature text={letterData.signature} />
      </LetterPaper>
      <NextSection
        title="The Big Question 💍"
        description="There is one last thing I want to ask you..."
        buttonText="Continue to Proposal"
        onClick={() => navigate("/proposal")}
      />
    </section>
  );
};

export default Letter;
