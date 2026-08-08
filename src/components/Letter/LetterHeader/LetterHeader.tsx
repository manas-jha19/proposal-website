import "./LetterHeader.css";
interface LetterHeaderProps {
  title: string;
  subTitle: string;
}

const LetterHeader = ({ title, subTitle }: LetterHeaderProps) => {
  return (
    <div className="letter-header">
      <span className="letter-icon">💌</span>
      <h1>{title}</h1>
      <p>{subTitle}</p>
    </div>
  );
};
export default LetterHeader;
