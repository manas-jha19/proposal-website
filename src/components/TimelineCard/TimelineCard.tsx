import "./TimelineCard.css";
import type { TimelineItem } from "../../types/timeline";
import { memo } from "react";
interface TimelineCardProps {
  item: TimelineItem;
  isActive: boolean;
  onSelect(id: number): void;
}

const TimelineCard = ({ item, isActive, onSelect }: TimelineCardProps) => {
  const cardClass = isActive
    ? "timeline-card timeline-card--active"
    : "timeline-card";
  console.log("Rendering:", item.title);
  return (
    <div className={cardClass} onClick={() => onSelect(item.id)}>
      <div className="timeline-icon">{item.icon}</div>
      <h1>{item.title}</h1>
      <p>{item.description}</p>
      {isActive && <div className="timeline-card__action">View Memory →</div>}
    </div>
  );
};
export default memo(TimelineCard);
