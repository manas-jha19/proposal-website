import "./GalleryThumbnails.css";
import type { GalleryItem } from "../../../types/gallery";
interface GalleryThumbnailsProps {
  items: GalleryItem[];
  activeId: number;
  onSelect(id: number): void;
}
const GalleryThumbnails = ({
  items,
  activeId,
  onSelect,
}: GalleryThumbnailsProps) => {
  return (
    <div className="gallery-thumbnails">
      {items.map((item) => {
        const imageClass =
          activeId === item.id
            ? "gallery-thubnail gallery-thumbnail--active"
            : "gallery-thumbnail";
        return (
          <img
            key={item.id}
            src={item.image}
            alt={item.title}
            className={imageClass}
            onClick={() => onSelect(item.id)}
          ></img>
        );
      })}
    </div>
  );
};
export default GalleryThumbnails;
