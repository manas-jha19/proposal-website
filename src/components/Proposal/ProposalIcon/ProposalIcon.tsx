import "./ProposalIcon.css";
interface ProposalIconProps {
  icon: string;
}
const ProposalIcon = ({ icon }: ProposalIconProps) => {
  return <span className="proposal-icon">{icon}</span>;
};
export default ProposalIcon;
