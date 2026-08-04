import "./TimelineContent.css";
import type { TimelineItem } from "../../../types/timeline";
import Quote from "../../ui/Quote/Quote";
interface TimelineContentProps {
  item: TimelineItem;
}

const TimelineContent = ({ item }: TimelineContentProps) => {
  return (
    <div className="timeline-content">
      <h2>{item.title}</h2>

      <p>{item.description}</p>

      <Quote text={item.quote} />
    </div>
  );
};

export default TimelineContent;
