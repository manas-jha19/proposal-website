import "./ProposalMessage.css";
interface ProposalMessageProps {
  message: string;
}
const ProposalMessage = ({ message }: ProposalMessageProps) => {
  return <p className="proposal-message">{message}</p>;
};
export default ProposalMessage;
