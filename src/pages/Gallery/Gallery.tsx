import "./Gallery.css";
import { useState } from "react";
import { galleryData } from "../../data/gallery";
import GalleryViewer from "../../components/Gallery/GalleryViewer/GalleryViewer";
import NextSection from "../../components/ui/NextSection/NextSection";
import GalleryThumbnails from "../../components/Gallery/GalleryThumbnails/GalleryThumbnails";
import galleryMusic from "../../assets/music/gallery.mp3";
import BackgroundMusic from "../../components/BackgroundMusic/BackgroundMusic";
import { useNavigate } from "react-router-dom";

const Gallery = () => {
  const [activeId, setActiveId] = useState(1);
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
  const lastImage = activeId == galleryData.length;
  const navigate = useNavigate();
  return (
    <section className="gallery">
      <BackgroundMusic src={galleryMusic} volume={0.5} loop />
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
      {lastImage && (
        <NextSection
          title="A Letter From My Heart 💌"
          description="Some feelings are better expressed with words."
          buttonText="Read Letter"
          onClick={() => navigate("/letter")}
        />
      )}
    </section>
  );
};

export default Gallery;
