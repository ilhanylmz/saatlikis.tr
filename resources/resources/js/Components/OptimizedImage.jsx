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
    // Warn in development if alt text is missing or generic
    if (process.env.NODE_ENV === 'development' && (!alt || alt === 'image' || alt === 'img')) {
        console.warn(`[OptimizedImage] Missing or generic alt text for image: ${src}`);
    }

    const finalAlt = alt || '';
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
        }
        // Silently hide broken images instead of loading a missing placeholder
    };

    return (
        <img
            src={src}
            srcSet={generateSrcSet(src)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            alt={finalAlt}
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
