import React from 'react';

interface HeaderProps {
    onNewSearch: () => void;
    showNewSearchButton: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNewSearch, showNewSearchButton }) => {
    return (
        <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200">
            <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <h1 className="text-xl font-bold tracking-tight text-gray-900">サムネイル・インスピレーション検索</h1>
                </div>
                {showNewSearchButton && (
                     <button 
                        onClick={onNewSearch}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 text-sm"
                    >
                        新しい検索
                    </button>
                )}
            </div>
        </header>
    );
};