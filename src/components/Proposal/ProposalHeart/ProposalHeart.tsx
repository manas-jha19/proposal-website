import "./ProposalHeart.css";
interface ProposalHeartProps {
  heart: string;
}
const ProposalHeart = ({ heart }: ProposalHeartProps) => {
  return <div className="proposal-heart">{heart}</div>;
};
export default ProposalHeart;
