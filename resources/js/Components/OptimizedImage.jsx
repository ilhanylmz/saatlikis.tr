import React from 'react';

export default function OptimizedImage({
    src,
    alt,
    width,
    height,
    className = '',
    objectFit = 'cover',
    priority = false,
    onError
}) {
    // Generate srcset for responsive images
    const generateSrcSet = (baseSrc) => {
        const widths = [320, 640, 768, 1024, 1280, 1920];
        return widths
            .map(w => `${baseSrc}?w=${w} ${w}w`)
            .join(', ');
    };

    const handleImageError = (e) => {
        if (onError) {
            onError(e);
        } else {
            // Fallback to placeholder
            e.target.src = '/images/placeholder.jpg';
        }
    };

    return (
        <img
            src={src}
            srcSet={generateSrcSet(src)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={className}
            style={{ objectFit }}
            onError={handleImageError}
        />
    );
}
