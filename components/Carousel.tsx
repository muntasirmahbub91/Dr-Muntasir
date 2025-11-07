import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface CarouselProps {
  images: { src: string; alt: string }[];
  baseWidth: number;
  baseHeight: number;
  aspectRatio?: '1:1';
}

const Carousel: React.FC<CarouselProps> = ({ images, baseWidth, baseHeight, aspectRatio }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const goToPrevious = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, images.length]);

  const goToNext = useCallback(() => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, images.length]);

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };
  
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      goToNext();
    }

    if (touchStartX.current - touchEndX.current < -50) {
      goToPrevious();
    }
  };


  useEffect(() => {
    const timer = setTimeout(() => {
      goToNext();
    }, 5000); // Auto-play every 5 seconds
    return () => clearTimeout(timer);
  }, [currentIndex, goToNext]);

  const aspectClass = aspectRatio === '1:1' ? 'aspect-square' : '';
  const imageClass = aspectRatio === '1:1' ? 'w-full h-full object-cover' : 'w-full h-auto object-cover';

  return (
    <div className="relative w-full" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
      <div className="overflow-hidden rounded-3xl shadow-card border border-divider">
        <div
          className="flex transition-transform ease-in-out duration-500"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className={`w-full flex-shrink-0 ${aspectClass}`}>
              <OptimizedImage
                src={image.src}
                baseWidth={baseWidth}
                baseHeight={baseHeight}
                alt={image.alt}
                className={imageClass}
                sizes="(max-width: 768px) 90vw, 768px"
                eager={index === 0} // Eager load the first image
              />
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={goToPrevious} 
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-surface/70 hover:bg-surface text-text-primary p-2 rounded-full shadow-md transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={goToNext} 
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-surface/70 hover:bg-surface text-text-primary p-2 rounded-full shadow-md transition-colors"
        aria-label="Next image"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentIndex === slideIndex ? 'bg-primary scale-125' : 'bg-surface/80'
            }`}
            aria-label={`Go to slide ${slideIndex + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;