import "./Timeline.css";
import TimelineCard from "../../components/TimelineCard/TimelineCard";
import { timelineData } from "../../data/timeline";
import { useState, useRef, useEffect, useCallback } from "react";
import TimelineDetails from "../../components/TimelineDetails/TimelineDetails";
import { AnimatePresence } from "framer-motion";
import timelimeMusic from "../../assets/music/timeline.mp3";
import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";

const Timeline = () => {
  const [activeId, setActiveId] = useState(0);

  const activeStory = timelineData.find((item) => item.id === activeId);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const isLastStory = activeId === timelineData[timelineData.length - 1].id;

  const handleSelect = useCallback(
    (id: number) => {
      if (id === activeId) return;

      setActiveId(id);
    },
    [activeId],
  );

  useEffect(() => {
    detailsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [activeId]);

  return (
    <section className="timeline">
      <BackgroundMusic src={timelimeMusic} volume={0.6} loop />
      {timelineData.map((item) => (
        <TimelineCard
          key={item.id}
          item={item}
          isActive={activeId === item.id}
          onSelect={handleSelect}
        />
      ))}
      <div className="timeline__details" ref={detailsRef}>
        <AnimatePresence mode="wait">
          {activeStory && (
            <TimelineDetails
              key={activeStory.id}
              isLastStory={isLastStory}
              item={activeStory}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
export default Timeline;
