import React, { useEffect } from 'react';
import type { Thumbnail } from '../types';
import { YoutubeThumbnail } from './YoutubeThumbnail';

interface ThumbnailModalProps {
    thumbnail: Thumbnail;
    onClose: () => void;
}

export const ThumbnailModal: React.FC<ThumbnailModalProps> = ({ thumbnail, onClose }) => {
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden relative animate-fade-in"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 bg-gray-100/50 hover:bg-gray-200/70 rounded-full p-2 transition-colors z-10"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <YoutubeThumbnail videoId={thumbnail.videoId} alt={thumbnail.title} className="w-full h-auto aspect-video object-cover bg-gray-200" />
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{thumbnail.title}</h2>
                    <p className="text-lg text-gray-600 mb-6">{thumbnail.channelName}</p>
                    <a 
                        href={`https://www.youtube.com/watch?v=${thumbnail.videoId}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                    >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                        YouTubeで見る
                    </a>
                </div>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};