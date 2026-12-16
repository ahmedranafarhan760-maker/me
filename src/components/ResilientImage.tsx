import React, { useState } from 'react';
import { Moon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#190f2b] via-[#0e0917] to-[#07050b] text-purple-300/70 ${className}`}
      >
        <Moon className="h-6 w-6 mb-1.5 opacity-60" />
        {fallbackTitle ? (
          <span className="text-xs font-medium text-purple-200/70 px-3 text-center truncate max-w-full">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
