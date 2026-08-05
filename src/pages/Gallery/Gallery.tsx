import "./Gallery.css";
import { useState } from "react";
import { galleryData } from "../../data/gallery";
import GalleryViewer from "../../components/Gallery/GalleryViewer/GalleryViewer";
import GalleryThumbnails from "../../components/Gallery/GalleryThumbnails/GalleryThumbnails";

const Gallery = () => {
  const [activeId, setActiveId] = useState(2);
  const activeImage = galleryData.find((item) => item.id === activeId);
  const handleSelect = (id: number) => {
    setActiveId(id);
  };
  const handlePrev = () => {
    if (activeId > 1) {
      setActiveId((prev) => prev - 1);
    }
  };
  const handleNext = () => {
    if (activeId < galleryData.length) {
      setActiveId((next) => next + 1);
    }
  };
  return (
    <section className="gallery">
      <div className="gallery-title">
        <h1>Our Memories ❤️</h1>
        <p>Every picture tells a part of our story.</p>
      </div>
      <GalleryThumbnails
        items={galleryData}
        activeId={activeId}
        onSelect={handleSelect}
      />
      {activeImage && (
        <GalleryViewer
          item={activeImage}
          onNext={handleNext}
          onPrevious={handlePrev}
          isFirst={activeId === 1}
          isLast={activeId === galleryData.length}
        />
      )}
    </section>
  );
};

export default Gallery;
