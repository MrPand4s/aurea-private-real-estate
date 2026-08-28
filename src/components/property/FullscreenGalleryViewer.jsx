import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "./FullscreenGalleryViewer.css";

export default function FullscreenGalleryViewer({ images = [], initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, images.length, onClose]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const currentImg = images[currentIndex];
  if (!currentImg) return null;

  return (
    <div className="fullscreen-gallery-overlay" role="dialog" aria-modal="true">
      {/* Top Bar */}
      <div className="gallery-top-bar">
        <div className="gallery-counter">
          <span>{currentIndex + 1}</span> / <span>{images.length}</span>
        </div>
        <div className="gallery-caption">{currentImg.alt}</div>
        <button
          type="button"
          className="gallery-close-btn"
          onClick={onClose}
          aria-label="Fechar galeria"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Stage */}
      <div className="gallery-stage">
        <button
          type="button"
          className="gallery-nav-btn prev-btn"
          onClick={handlePrev}
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={32} />
        </button>

        <div className="gallery-current-slide">
          <img
            src={currentImg.url}
            alt={currentImg.alt}
            className="gallery-active-img"
          />
        </div>

        <button
          type="button"
          className="gallery-nav-btn next-btn"
          onClick={handleNext}
          aria-label="Próxima imagem"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Thumbnails strip */}
      <div className="gallery-thumbs-strip">
        {images.map((img, idx) => (
          <button
            key={img.id || idx}
            type="button"
            className={`gallery-thumb-btn ${idx === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(idx)}
          >
            <img src={img.url} alt={img.alt} />
          </button>
        ))}
      </div>
    </div>
  );
}
