import { useState } from "react";
import "./Carousel.css";

export default function Carousel({ pictures, title }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((index) =>
      index === pictures.length - 1 ? 0 : index + 1,
    );
  };

  const previousImage = () => {
    setCurrentImageIndex((index) =>
      index === 0 ? pictures.length - 1 : index - 1,
    );
  };

  return (
    <div className="apartment-gallery">
      <div className="carousel-container">
        <img
          src={pictures[currentImageIndex]}
          alt={`${title} - Image ${currentImageIndex + 1}`}
          className="carousel-image"
        />

        {pictures.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-btn carousel-btn-prev"
              onClick={previousImage}
              aria-label="Image précédente"
            >
              &#8249;
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn-next"
              onClick={nextImage}
              aria-label="Image suivante"
            >
              &#8250;
            </button>
            <div className="carousel-counter">
              {currentImageIndex + 1}/{pictures.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
