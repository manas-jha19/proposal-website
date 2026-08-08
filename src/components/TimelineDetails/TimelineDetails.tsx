import type { TimelineItem } from "../../types/timeline";
import "./TimelineDetails.css";
import { motion } from "framer-motion";
import TimelineHero from "./TimelineHero/TimelineHero";
import TimelineContent from "./TimelineContent/TimelineContent";
import NextSection from "../ui/NextSection/NextSection";
import Gallery from "../../pages/Gallery/Gallery";

import { useNavigate } from "react-router-dom";

interface TimelineDetailsProps {
  item: TimelineItem;
  isLastStory: boolean;
}
const TimelineDetails = ({ item, isLastStory }: TimelineDetailsProps) => {
  const navigate = useNavigate();
  return (
    <motion.div
      className="timeline-details"
      initial={{
        opacity: 0,

        y: 40,

        scale: 0.95,
      }}
      animate={{
        opacity: 1,

        y: 0,

        scale: 1,
      }}
      transition={{
        delay: 0.25,

        duration: 0.5,
      }}
    >
      <TimelineHero item={item} />
      <TimelineContent item={item} />
      {isLastStory && (
        <NextSection
          item={item.galleryPreview}
          title="Every memory has a picture ❤️"
          description="Let's relive every beautiful moment together."
          buttonText="Open Our Gallery ❤️→"
          onClick={() => navigate("/gallery")}
        />
      )}
    </motion.div>
  );
};
export default TimelineDetails;
