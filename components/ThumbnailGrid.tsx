
import React from 'react';
import type { Thumbnail } from '../types';
import { ThumbnailCard } from './ThumbnailCard';

interface ThumbnailGridProps {
    thumbnails: Thumbnail[];
    onThumbnailClick: (thumbnail: Thumbnail) => void;
}

export const ThumbnailGrid: React.FC<ThumbnailGridProps> = ({ thumbnails, onThumbnailClick }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {thumbnails.map((thumbnail) => (
                <ThumbnailCard 
                    key={thumbnail.videoId} 
                    thumbnail={thumbnail} 
                    onClick={() => onThumbnailClick(thumbnail)}
                />
            ))}
        </div>
    );
};
