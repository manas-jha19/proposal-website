import "./Proposal.css";
import { useNavigate } from "react-router-dom";
import ProposalData from "../../data/proposal";
import ProposalIcon from "../../components/Proposal/ProposalIcon/ProposalIcon";
import ProposalQuestions from "../../components/Proposal/ProposalQuestions/ProposalQuestions";
import ProposalMessage from "../../components/Proposal/ProposalMessage/ProposalMessage";
import ProposalHeart from "../../components/Proposal/ProposalHeart/ProposalHeart";
import ProposalAction from "../../components/Proposal/ProposalAction/ProposalAction";
import proposeMusic from "../../assets/music/proposal.mp3";
import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";
const Proposal = () => {
  const navigate = useNavigate();

  const handleYes = () => {
    navigate("/celebration");
  };

  return (
    <section className="proposal">
      <BackgroundMusic src={proposeMusic} volume={0.5} loop />
      <div className="proposal-card">
        <ProposalIcon icon="💍" />
        <ProposalQuestions
          title={ProposalData.title}
          eyeBrow={ProposalData.eyeBrow}
          highlightedTitle={ProposalData.highlighedTitle}
        />
        <ProposalMessage message={ProposalData.message} />
        <ProposalHeart heart="❤️" />

        <ProposalAction
          onYes={handleYes}
          noButtonText={ProposalData.noButtonText}
          yesButtonText={ProposalData.yesButtonText}
        />
      </div>
    </section>
  );
};
export default Proposal;
