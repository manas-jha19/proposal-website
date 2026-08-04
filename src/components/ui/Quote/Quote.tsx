import "./Quote.css";
interface QuoteProps {
  text: string;
}

const Quote = ({ text }: QuoteProps) => {
  return <blockquote>{text}</blockquote>;
};
export default Quote;
