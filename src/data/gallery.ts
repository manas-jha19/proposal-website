import type { GalleryItem } from "../types/gallery";
import HelloImg from "../assets/images/timeline/hello2.jpg";
import SmileImg from "../assets/images/timeline/smile.jpg";
import CloseImg from "../assets/images/timeline/close.jpg";
import JourneyImg from "../assets/images/timeline/foravre.jpg";

export const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: "The First Hello",
    image: HelloImg,
    caption: "Every great story begins with a simple hello.",
  },
  {
    id: 2,
    title: "The First smile",
    image: SmileImg,
    caption: "A smile that made everything brighter.",
  },
  {
    id: 3,
    title: "Growing Closer",
    image: CloseImg,
    caption: "Every conversation brought us closer.",
  },
  {
    id: 4,
    title: "Our Beautiful Journey",
    image: JourneyImg,
    caption: "The beginning of countless beautiful memories.",
  },
];
