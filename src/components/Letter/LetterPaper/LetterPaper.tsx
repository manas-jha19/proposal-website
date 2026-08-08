import "./LetterPaper.css";
import type { ReactNode } from "react";
interface LetterPaperProps {
  children: ReactNode;
}

const LetterPaper = ({ children }: LetterPaperProps) => {
  return <div className="letter-paper">{children}</div>;
};

export default LetterPaper;
