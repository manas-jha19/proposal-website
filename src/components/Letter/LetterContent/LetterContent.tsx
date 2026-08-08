import "./LetterContent.css";
interface LetterContentProps {
  greeting: string;
  paragraphs: string[];
}
const LetterContent = ({ greeting, paragraphs }: LetterContentProps) => {
  return (
    <div className="letter-content">
      <h2>{greeting}</h2>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
};
export default LetterContent;
