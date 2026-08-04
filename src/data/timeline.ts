import type { TimelineItem } from "../types/timeline";
import HelloImg from "../assets/images/timeline/hello.jpg";
import SmileImg from "../assets/images/timeline/smile.jpg";
import CloseImg from "../assets/images/timeline/close.jpg";
import JourneyImg from "../assets/images/timeline/foravre.jpg";
export const timelineData: TimelineItem[] = [
  {
    id: 1,
    icon: "👋",
    title: "The First Hello",
    description: "Every beautiful story begins with a simple hello.",
    date: "01/01/2020",
    location: "Instagram 💌",
    quote: "this is hello quote",
    image: HelloImg,
    galleryPreview: [HelloImg],
  },
  {
    id: 2,
    icon: "😊",
    title: "First Smile",
    description: "That smile stayed in my mind forever.",
    date: "26/01/2020",
    location: "Video call",
    quote: "this is smile quote",
    image: SmileImg,
    galleryPreview: [SmileImg],
  },
  {
    id: 3,
    icon: "🌸",
    title: "Getting Close",
    description: "Every conversation made us know each other a little more.",
    date: "020/04/2020",
    location: "thane mumbai",
    quote: "this is getting close quote",
    image: CloseImg,
    galleryPreview: [CloseImg],
  },
  {
    id: 4,
    icon: "❤️",
    title: "A Beautiful Journey",
    description: "Now every moment feels special because you're in it.",
    date: "01/10/2020",
    location: "Andheri mumbai",
    quote: "this is journey quote",
    image: JourneyImg,
    galleryPreview: [JourneyImg],
  },
];
