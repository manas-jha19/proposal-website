import "./ProposalAction.css";

import { useState } from "react";
interface ProposalActionProps {
  onYes(): void;
  yesButtonText: string;
  noButtonText: string;
}
const ProposalAction = ({
  onYes,
  yesButtonText,
  noButtonText,
}: ProposalActionProps) => {
  const [notYetCount, setNotYetCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleNot = () => {
    setNotYetCount((prev) => prev + 1);
    if (notYetCount >= 3) {
      const x = Math.floor(Math.random() * 70) - 35;
      const y = Math.floor(Math.random() * 150) - 100;
      setNoPosition({ x, y });
    }
  };
  const getResponse = () => {
    if (notYetCount === 1) {
      return "Hmm... are you sure? 🥺❤️";
    }
    if (notYetCount === 2) {
      return "I'll wait... but my heart is still hoping. 💗";
    }
    if (notYetCount === 3) {
      return "Hey! You can't escape that easily 🙈❤️";
    }

    return "Nice try! 😄❤️";
  };
  const onMouseEnter = () => {
    if (notYetCount > 3) {
      const x = Math.floor(Math.random() * 120) - 70;
      const y = Math.floor(Math.random() * 150) - 100;
      setNoPosition({ x, y });
    }
  };
  return (
    <div className="proposal-actions-wrapper">
      <div className="proposal-actions">
        <button className="proposal-yes" onClick={onYes}>
          {yesButtonText}
        </button>
        <button
          className={`proposal-no ${
            notYetCount >= 3 ? "proposal-no--running" : ""
          }`}
          style={{
            transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
          }}
          onClick={handleNot}
          onMouseEnter={onMouseEnter}
        >
          {noButtonText}
        </button>
      </div>
      {notYetCount > 0 && <p className="proposal-response">{getResponse()}</p>}
    </div>
  );
};
export default ProposalAction;
