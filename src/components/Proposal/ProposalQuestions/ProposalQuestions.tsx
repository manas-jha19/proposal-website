import "./ProposalQuestions.css";
interface ProposalQuestionsProps {
  eyeBrow: string;
  title: string;
  highlightedTitle: string;
}
const ProposalQuestions = ({
  eyeBrow,
  title,
  highlightedTitle,
}: ProposalQuestionsProps) => {
  return (
    <div className="proposal-question">
      <p className="proposal-eyebrow">{eyeBrow}</p>
      <h1>
        {title}
        <span>{highlightedTitle}</span>
      </h1>
    </div>
  );
};

export default ProposalQuestions;
