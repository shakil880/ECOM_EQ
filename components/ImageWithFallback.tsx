'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Image component with fallback placeholder when image fails to load.
 */
export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const effectiveSizes = sizes;
  const loading = priority ? 'eager' : 'lazy';

  if (hasError) {
    return (
      <div
        className={`${className} bg-gray-100 flex items-center justify-center`}
        style={
          !fill && width && height
            ? { width: `${width}px`, height: `${height}px` }
            : {}
        }
      >
        <div className="flex flex-col items-center justify-center gap-2 text-gray-400">
          <ImageOff size={32} />
          <span className="text-xs font-medium">No Image</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      sizes={effectiveSizes}
      priority={priority}
      loading={loading}
      onError={() => setHasError(true)}
    />
  );
};
