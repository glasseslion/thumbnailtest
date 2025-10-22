import React from 'react';
import type { Thumbnail } from '../types';
import { YoutubeThumbnail } from './YoutubeThumbnail';

interface ThumbnailCardProps {
    thumbnail: Thumbnail;
    onClick: () => void;
}

export const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ thumbnail, onClick }) => {
    return (
        <div 
            className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300 transform hover:-translate-y-1 border border-gray-200"
            onClick={onClick}
        >
            <div className="relative">
                <YoutubeThumbnail videoId={thumbnail.videoId} alt={thumbnail.title} className="w-full h-auto aspect-video object-cover bg-gray-200" />
                 <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            <div className="p-4">
                <h3 className="font-bold text-md text-gray-800 leading-tight truncate group-hover:text-red-600 transition-colors duration-300">
                    {thumbnail.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 truncate">{thumbnail.channelName}</p>
            </div>
        </div>
    );
};