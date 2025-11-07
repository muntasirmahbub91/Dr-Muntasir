
import React, { useState, useEffect } from 'react';

// To use local images, add your file to the /public/images/ folder
// and pass the path to the `src` prop, e.g., src="/images/your-image.jpg".

interface OptimizedImageProps {
  src?: string; // Path to local image in /public folder
  baseWidth: number;
  baseHeight: number;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  baseWidth,
  baseHeight,
  alt,
  className = '',
  eager = false,
  sizes,
}) => {
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setIsError(false); // Reset error state if src prop changes
  }, [src]);

  // SVG placeholder is used if src is missing or if the image fails to load
  const placeholderSrc = `data:image/svg+xml,%3Csvg width='${baseWidth}' height='${baseHeight}' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23F0F0F0'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='14' fill='%23AAA' dominant-baseline='middle' text-anchor='middle'%3E${alt}%3C/text%3E%3C/svg%3E`;

  if (!src || isError) {
    return (
      <img
        src={placeholderSrc}
        alt={alt}
        className={className}
        width={baseWidth}
        height={baseHeight}
      />
    );
  }

  return (
    <img
      loading={eager ? 'eager' : 'lazy'}
      src={src}
      alt={alt}
      className={className}
      width={baseWidth}
      height={baseHeight}
      sizes={sizes}
      onError={() => setIsError(true)}
    />
  );
};

export default OptimizedImage;