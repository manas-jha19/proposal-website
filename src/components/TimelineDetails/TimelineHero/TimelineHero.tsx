import "./TimelineHero.css";
import type { TimelineItem } from "../../../types/timeline";
interface TimelineHeroProps {
  item: TimelineItem;
}

const TimelineHero = ({ item }: TimelineHeroProps) => {
  return (
    <div className="timeline-hero">
      <div className="timeline-hero__image">
        <img src={item.image} alt={item.title} />
        <div className="timeline-hero__overlay">
          <div className="timeline-hero__icon">{item.icon}</div>
          <div className="timeline-hero__meta">
            {item.date} • {item.location}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TimelineHero;
