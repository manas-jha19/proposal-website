import "./Signature.css";
interface SignatureProps {
  text: string;
}

const Signature = ({ text }: SignatureProps) => {
  return (
    <div className="signature">
      <p>{text}</p>
    </div>
  );
};
export default Signature;
