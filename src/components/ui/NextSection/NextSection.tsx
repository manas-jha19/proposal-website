import GalleryStack from "../GalleryStack/GalleryStack";

import "./NextSection.css";
interface NextSectionProps {
  title: string;
  description: string;
  buttonText: string;
  onClick(): void;
  galleryImage?: string[];
}

const NextSection = ({
  title,
  description,
  buttonText,
  onClick,
  galleryImage,
}: NextSectionProps) => {
  return (
    <div className="next-section">
      {/* <div className="next-section__icon">📷</div> */}
      {galleryImage && <GalleryStack image={galleryImage} />}

      <h2>{title}</h2>
      <p>{description}</p>
      <button onClick={onClick}>{buttonText}</button>
    </div>
  );
};
export default NextSection;
