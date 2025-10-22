import React, { useMemo, useState, useCallback } from 'react';

interface YoutubeThumbnailProps {
    videoId: string;
    alt: string;
    className?: string;
}

const SOURCES = [
    (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    (id: string) => `https://img.youtube.com/vi/${id}/sddefault.jpg`,
    (id: string) => `https://img.youtube.com/vi/${id}/mqdefault.jpg`,
    (id: string) => `https://img.youtube.com/vi/${id}/default.jpg`,
];

export const YoutubeThumbnail: React.FC<YoutubeThumbnailProps> = ({ videoId, alt, className }) => {
    const [sourceIndex, setSourceIndex] = useState<number>(0);
    const [forceSrc, setForceSrc] = useState<string | null>(null);
    const src = useMemo(() => {
        if (forceSrc) return forceSrc;
        return SOURCES[Math.min(sourceIndex, SOURCES.length - 1)](videoId);
    }, [forceSrc, sourceIndex, videoId]);

    const handleError = useCallback(() => {
        setSourceIndex((prev) => {
            const next = prev + 1;
            if (next >= SOURCES.length) {
                // 最終フォールバック: シンプルなプレースホルダーSVG
                const placeholder = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">\n  <rect width="640" height="360" fill="#e5e7eb"/>\n  <g fill="#9ca3af">\n    <rect x="180" y="130" width="280" height="100" rx="8"/>\n    <polygon points="280,160 280,200 320,180" fill="#e5e7eb"/>\n  </g>\n  <text x="50%" y="85%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="18">No thumbnail</text>\n</svg>'
                )}`;
                setForceSrc(placeholder);
                return prev; // これ以上進めない
            }
            return next;
        });
    }, []);

    return (
        <img
            src={src}
            alt={alt}
            onError={handleError}
            loading="lazy"
            className={className}
        />
    );
};


