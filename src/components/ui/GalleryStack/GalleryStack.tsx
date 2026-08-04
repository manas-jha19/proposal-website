import "./GalleryStack.css";
interface GalleryStackProps {
  image: string[];
}

const GalleryStack = ({ image }: GalleryStackProps) => {
  return (
    <div className="gallery-stack">
      {image.slice(0, 3).map((img, index) => (
        <img
          src={img}
          key={index}
          className={`gallery-stack__img gallery-stack__img-${index}`}
        />
      ))}
      <div className="gallery-stack__count">+{image.length} Photos</div>
    </div>
  );
};

export default GalleryStack;
