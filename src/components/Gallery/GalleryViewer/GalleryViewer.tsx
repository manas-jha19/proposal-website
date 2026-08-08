import "./GalleryViewer.css";
import type { GalleryItem } from "../../../types/gallery";
import NextSection from "../../ui/NextSection/NextSection";

interface GalleryViewerProps {
  item: GalleryItem;
  onPrevious(): void;
  onNext(): void;
  isFirst: boolean;
  isLast: boolean;
}

const GalleryViewer = ({
  item,
  onPrevious,
  onNext,
  isFirst,
  isLast,
}: GalleryViewerProps) => {
  return (
    <div className="gallery-viewer">
      <img
        src={item.image}
        alt={item.title}
        className="gallery-viewer__image"
      ></img>
      <div className="gallery-viewer__content">
        <h2 className="gallery-viewer__title">{item.title}</h2>
        <p>{item.caption}</p>
      </div>
      <div className="gallery-viewer__actions">
        <button onClick={onPrevious} disabled={isFirst}>
          ← Previous
        </button>
        <button onClick={onNext} disabled={isLast}>
          Next →
        </button>
      </div>
    </div>
  );
};

export default GalleryViewer;
