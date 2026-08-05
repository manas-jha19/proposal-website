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
    description:
      "A simple message turned into the beginning of something truly unforgettable.",
    date: "14 February 2023",
    location: "Social Media 💌",
    quote:
      "Sometimes a single 'Hello' is all it takes to change your entire story.",
    image: HelloImg,
    galleryPreview: [HelloImg],
  },

  {
    id: 2,
    icon: "😊",
    title: "The First Smile",
    description:
      "Your smile became my favorite memory long before we ever met in person.",
    date: "02 March 2023",
    location: "Late Night Video Call 📹",
    quote: "Some smiles are beautiful, but yours felt like home.",
    image: SmileImg,
    galleryPreview: [SmileImg],
  },

  {
    id: 3,
    icon: "🌸",
    title: "Growing Closer",
    description:
      "Every conversation made us laugh a little more and care a little deeper.",
    date: "18 April 2023",
    location: "Our Favorite Café ☕",
    quote: "The best relationships are built one conversation at a time.",
    image: CloseImg,
    galleryPreview: [CloseImg],
  },

  {
    id: 4,
    icon: "❤️",
    title: "Our Beautiful Journey",
    description:
      "What started as a coincidence slowly became the happiest chapter of our lives.",
    date: "01 July 2023",
    location: "A Special Place 🌇",
    quote:
      "Every love story is beautiful, but ours became my favorite adventure.",
    image: JourneyImg,
    galleryPreview: [HelloImg, SmileImg, CloseImg, JourneyImg],
  },
];
