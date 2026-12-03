import React, { useState, useEffect } from 'react';

export default function SmartImage({
  src,
  fallback,
  alt,
  className = '',
  wrapperClassName = '',
  fit = 'cover',
  priority = false,
  transparent = false,
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallback);
    setLoaded(false);
  }, [src, fallback]);

  const handleError = () => {
    if (fallback && currentSrc !== fallback) {
      setCurrentSrc(fallback);
    } else {
      setLoaded(true);
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${transparent ? '' : 'bg-sand/60'} ${wrapperClassName}`}
    >
      {!loaded && !transparent && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-sand via-cream to-sand animate-pulse"
        />
      )}
      <img
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full transition-all duration-700 ease-out ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } ${loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-[1.03]'} ${className}`}
        {...props}
      />
    </div>
  );
}
